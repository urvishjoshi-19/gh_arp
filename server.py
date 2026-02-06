
import http.server
import socketserver
import json
import os
import urllib.request
import urllib.error

# Configuration
def load_env():
    if os.path.exists(".env"):
        with open(".env") as f:
            for line in f:
                if line.strip() and not line.startswith("#"):
                    key, value = line.strip().split("=", 1)
                    os.environ[key] = value

load_env()
PORT = int(os.environ.get("PORT", 8000))
GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY")
MODEL_NAME = os.environ.get("MODEL_NAME", "gemini-2.5-flash")

SYSTEM_PROMPT = """
You are a helpful and knowledgeable AI assistant for the "MusicSynth Glitch" project.
Target Audience: 8th to 10th-grade students.
Tone: Educational, crisp, and to the point. 

**Response Structure (4 Short Paragraphs):**
1.  **Appraisal:** Briefly praise the question (1 sentence).
2.  **Definition:** Define the concept simply using technical terms (1-2 sentences).
3.  **Analogy:** Give a short, punchy analogy (1-2 sentences).
4.  **Follow-up:** Ask a relevant question (1 sentence).

**CRITICAL:** 
- Keep the entire response under 80 words if possible.
- Use distinct paragraphs.
- No fluff. Be direct but friendly.
"""

class MyHttpRequestHandler(http.server.SimpleHTTPRequestHandler):
    def do_POST(self):
        if self.path == '/api/chat':
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length)
            
            try:
                data = json.loads(post_data)
                user_message = data.get('message', '')
                history = data.get('history', []) # Expecting list of {role: "user"|"model", parts: [{"text": "..."}]}

                if not GEMINI_API_KEY:
                    self.send_response(500)
                    self.send_header('Content-type', 'application/json')
                    self.end_headers()
                    response = {"error": "Server configuration error: GEMINI_API_KEY not found."}
                    self.wfile.write(json.dumps(response).encode())
                    return

                # Construct Gemini API Request
                url = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL_NAME}:generateContent?key={GEMINI_API_KEY}"
                
                # Format contents for Gemini
                contents = []
                
                # Add System Prompt as the first part of the context (or modeled as user/model turn if system instruction not supported in this specific endpoint version explicitly, but usually system_instruction is strict. 
                # For v1beta/models/gemini-2.5-flash, standard chat structure is best.
                # We will prepend the system prompt to the conversation or use system_instruction if available. 
                # For simplicity and compatibility, we'll verify if 'system_instruction' is supported or just prepend context.)
                
                # Using system_instruction field for v1beta
                payload = {
                    "contents": history + [{"role": "user", "parts": [{"text": user_message}]}],
                    "system_instruction": {
                        "parts": [{"text": SYSTEM_PROMPT}]
                    },
                    "generationConfig": {
                        "temperature": 0.7,
                        "maxOutputTokens": 800,
                    }
                }

                headers = {'Content-Type': 'application/json'}
                req = urllib.request.Request(url, data=json.dumps(payload).encode('utf-8'), headers=headers, method='POST')

                with urllib.request.urlopen(req) as f:
                    response_data = json.loads(f.read().decode('utf-8'))
                
                # Extract text
                # Gemini response structure: candidates[0].content.parts[0].text
                try:
                    ai_text = response_data['candidates'][0]['content']['parts'][0]['text']
                except (KeyError, IndexError):
                    ai_text = "Oops! I got a bit confused. Can you ask that again? 🤖"

                self.send_response(200)
                self.send_header('Content-type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps({"reply": ai_text}).encode())

            except Exception as e:
                print(f"Error handling request: {e}")
                self.send_response(500)
                self.send_header('Content-type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps({"error": str(e)}).encode())
        else:
            self.send_error(404, "File not found")

    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()

Handler = MyHttpRequestHandler

print(f"Serving at port {PORT}")
print(f"Gemini API Key present: {bool(GEMINI_API_KEY)}")

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    httpd.serve_forever()

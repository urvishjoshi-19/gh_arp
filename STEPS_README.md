# Hand Gesture Arpeggiator

Hand-controlled arpeggiator, drum machine, and audio reactive visualizer. Raise your hands to raise the roof!

An interactive web app built with threejs, mediapipe computer vision, Gemini AI, and tone.js.

- Hand #1 controls the arpeggios (raise hand to raise pitch, pinch to change volume)
- Hand #2 controls the drums (raise different fingers to change the pattern)
- AI Chat Assistant powered by Gemini 2.5 Flash for educational guidance

[Video](https://youtu.be/JepIs-DTBgk?si=4Y-FrQDF6KNy662C) | [Live Demo](https://collidingscopes.github.io/arpeggiator/) | [More Code & Tutorials](https://funwithcomputervision.com/)

<img src="assets/demo.png">

## 📋 Requirements

- **Python 3.x** (for running the custom server)
- **Modern web browser** with WebGL support
- **Camera access** enabled for hand tracking
- **Gemini API Key** (optional, required only for AI chat features)

## 🚀 Quick Start Guide

Follow these steps to get the project running on your local machine after cloning from GitHub.

### Step 1: Clone the Repository

```bash
git clone <your-repository-url>
cd arpeggiator
```

### Step 2: Get Your Gemini API Key (Optional)

The AI chat feature requires a Gemini API key. If you want to use the "Play with AI" functionality:

1. Visit [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Sign in with your Google account
3. Click **"Get API Key"** or **"Create API Key"**
4. Copy your API key

> **Note:** The app will work without an API key, but the AI chat feature will be disabled.

### Step 3: Configure Environment Variable

Set your Gemini API key as an environment variable:

**On macOS/Linux:**
```bash
export GEMINI_API_KEY="your_api_key_here"
```

**On Windows (Command Prompt):**
```cmd
set GEMINI_API_KEY=your_api_key_here
```

**On Windows (PowerShell):**
```powershell
$env:GEMINI_API_KEY="your_api_key_here"
```

> **Pro Tip:** To make this permanent, add the export command to your shell profile (`~/.bashrc`, `~/.zshrc`, etc.)

### Step 4: Start the Server

Run the custom Python server:

```bash
python3 server.py
```

You should see:
```
Serving at port 8000
Gemini API Key present: True
```

> **Note:** If you see `Gemini API Key present: False`, the AI chat won't work, but the hand tracking features will still function.

### Step 5: Open in Browser

Navigate to:
```
http://localhost:8000
```

Grant camera permissions when prompted, and start controlling music with your hands!

## 🎮 How to Use

1. **Allow Camera Access** - The app needs your camera for hand tracking
2. **Position Your Hands** - Hold both hands in front of the camera
3. **Control Music:**
   - **Left Hand:** Raise to increase pitch, pinch fingers to adjust volume
   - **Right Hand:** Raise different fingers to change drum patterns
4. **AI Assistant:** Click "Play with AI ✨" to ask questions about music, synthesis, or the project

## 🛠️ Technologies

- **MediaPipe** - Hand tracking and gesture recognition
- **Three.js** - Audio reactive visual rendering
- **Tone.js** - Synthesizer sounds and audio engine
- **Gemini 2.5 Flash** - AI-powered educational chat assistant
- **Python 3** - Custom server with AI API integration
- **HTML5 Canvas** - Visual feedback and effects
- **JavaScript (ES6+)** - Real-time interaction logic

## 📁 Project Structure

```
arpeggiator/
├── server.py              # Custom Python server with Gemini AI integration
├── index.html             # Main HTML entry point
├── main.js                # Application initialization
├── game.js                # Core hand tracking and music logic
├── chat.js                # AI chat interface
├── faq.js                 # FAQ handling
├── MusicManager.js        # Music synthesis and arpeggiator
├── DrumManager.js         # Drum machine logic
├── WaveformVisualizer.js  # Audio visualization
├── styles.css             # Application styling
└── assets/                # Images, fonts, and media files
```

## 🔧 Troubleshooting

### Port Already in Use

If port 8000 is already occupied, you can modify the `PORT` variable in `server.py`:

```python
PORT = 8080  # Change to any available port
```

### Camera Not Working

- Ensure you've granted camera permissions in your browser
- Check that no other application is using your camera
- Try refreshing the page or restarting the browser

### AI Chat Not Responding

- Verify your `GEMINI_API_KEY` is set correctly
- Check the terminal output for `Gemini API Key present: True`
- Ensure you have an active internet connection
- Check your Gemini API quota at [Google AI Studio](https://aistudio.google.com/)

### Server Won't Start

- Ensure Python 3 is installed: `python3 --version`
- Check if port 8000 is available: `lsof -i :8000` (macOS/Linux)
- Try running with `python server.py` instead of `python3 server.py`

## 🌐 Deployment Notes

When deploying to GitHub:

1. **DO NOT commit** your API key directly in the code
2. **DO include** `server.py` and all JavaScript/HTML files
3. **DO exclude** `.DS_Store`, `node_modules/` (if any), and `.env` files
4. **DO include** the `assets/` folder with all media files

### Recommended `.gitignore`:

```
.DS_Store
.env
__pycache__/
*.pyc
node_modules/
.vscode/
```

## 📝 License

MIT License

## 🙏 Credits

- Three.js - https://threejs.org/
- MediaPipe - https://mediapipe.dev/
- Gemini AI - https://ai.google.dev/
- Tone.js - https://tonejs.github.io/

## 🔗 Related Projects

I've released several computer vision projects (with code + tutorials) here:
[Fun With Computer Vision](https://www.funwithcomputervision.com/)

You can purchase lifetime access and receive the full project files and tutorials. I'm adding more content regularly 🪬

You might also like some of my other open source projects:

- [3D Model Playground](https://collidingScopes.github.io/3d-model-playground) - control 3D models with voice and hand gestures
- [Threejs hand tracking tutorial](https://collidingScopes.github.io/threejs-handtracking-101) - Basic hand tracking setup with threejs and MediaPipe computer vision
- [Particular Drift](https://collidingScopes.github.io/particular-drift) - Turn photos into flowing particle animations
- [Video-to-ASCII](https://collidingScopes.github.io/ascii) - Convert videos into ASCII pixel art

## 📧 Contact

- Instagram: [@stereo.drift](https://www.instagram.com/stereo.drift/)
- Twitter/X: [@measure_plan](https://x.com/measure_plan)
- Email: [stereodriftvisuals@gmail.com](mailto:stereodriftvisuals@gmail.com)
- GitHub: [collidingScopes](https://github.com/collidingScopes)

## ☕ Donations

If you found this tool useful, feel free to buy me a coffee. 

My name is Alan, and I enjoy building open source software for computer vision, games, and more. This would be much appreciated during late-night coding sessions!

[![Buy Me A Coffee](https://www.buymeacoffee.com/assets/img/custom_images/yellow_img.png)](https://www.buymeacoffee.com/stereoDrift)
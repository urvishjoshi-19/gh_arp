
export function initChat() {
    // --- 1. Create Trigger Button ---
    const triggerBtn = document.createElement('button');
    triggerBtn.id = 'chat-trigger-btn';
    triggerBtn.textContent = 'Play with AI ✨';
    triggerBtn.onclick = toggleChat;
    document.body.appendChild(triggerBtn);

    // --- 2. Create Main Chat Container ---
    const container = document.createElement('div');
    container.id = 'ai-chat-container';
    container.style.display = 'none'; // Hidden by default
    document.body.appendChild(container);

    // --- 3. Chat Header (Title + Close Button) ---
    const header = document.createElement('div');
    header.className = 'chat-header';

    const title = document.createElement('span');
    title.textContent = "⚡ Glitch AI Assistant ⚡";
    title.style.fontWeight = "bold";
    title.style.marginLeft = "15px";

    const closeBtn = document.createElement('button');
    closeBtn.className = 'chat-close-btn';
    closeBtn.innerHTML = '✕';
    closeBtn.onclick = toggleChat;

    header.appendChild(title);
    header.appendChild(closeBtn);
    container.appendChild(header);

    // --- 4. Messages Area ---
    const messagesArea = document.createElement('div');
    messagesArea.id = 'chat-messages';

    // Welcome Message
    const welcomeMsg = document.createElement('div');
    welcomeMsg.className = 'message bot-message';
    welcomeMsg.innerHTML = "Hi there! 👋 I'm your shiny new AI assistant for MusicSynth Glitch! Ask me anything about how this magic works! ✨";
    messagesArea.appendChild(welcomeMsg);

    container.appendChild(messagesArea);

    // --- 5. Tags Area (3 Tiers, Above Input) ---
    const tagsContainer = document.createElement('div');
    tagsContainer.className = 'tags-container';

    const questions = [
        "🎯 How does it detect my finger?",
        "🧠 Is this AI or computer vision?",
        "📏 How does it measure distance?",
        "🔊 How does distance change pitch?",
        "👆 Why only my finger?",
        "🎥 Is my camera recorded?",
        "⚡ Is this real-time?",
        "🖐️ Multiple fingers?",
        "🌈 Lighting effects?",
        "📐 Accuracy?",
        "🧩 Hand leaves frame?",
        "🚫 Ignoring background?",
        "🧪 Model used?",
        "🖥️ Cloud or Device?",
        "🔐 Privacy?",
        "⏱️ Latency?",
        "🎮 Games/Music use?",
        "🛠️ Developer API?",
        "🚀 Cool use cases?"
    ];

    // Split questions into 3 rows
    const row1Queries = questions.slice(0, 7);
    const row2Queries = questions.slice(7, 13);
    const row3Queries = questions.slice(13);

    createTagsRow(tagsContainer, row1Queries, 'scroll-left', 60, -20);
    createTagsRow(tagsContainer, row2Queries, 'scroll-right', 70, -35); // Different direction/speed/delay
    createTagsRow(tagsContainer, row3Queries, 'scroll-left', 80, -10);

    container.appendChild(tagsContainer);

    // --- 6. Input Area ---
    const inputArea = document.createElement('div');
    inputArea.className = 'chat-input-area';

    const input = document.createElement('input');
    input.type = 'text';
    input.placeholder = 'Ask a question...';
    input.id = 'chat-input';
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage(input.value);
    });

    const sendBtn = document.createElement('button');
    sendBtn.className = 'send-btn';
    sendBtn.innerHTML = '➤';
    sendBtn.onclick = () => sendMessage(input.value);

    inputArea.appendChild(input);
    inputArea.appendChild(sendBtn);
    container.appendChild(inputArea);

    // --- Logic ---
    let chatHistory = [];
    let isOpen = false;

    function toggleChat() {
        isOpen = !isOpen;
        if (isOpen) {
            container.style.display = 'flex';
            triggerBtn.style.display = 'none';
            // Animation class?
            container.classList.add('open-anim');
        } else {
            container.style.display = 'none';
            triggerBtn.style.display = 'block';
        }
    }

    function createTagsRow(parent, items, animationName, duration, delay) {
        const wrapper = document.createElement('div');
        wrapper.className = 'tags-wrapper';

        const track = document.createElement('div');
        track.className = 'tags-track';
        track.style.animationName = animationName; // Support L->R and R->L
        track.style.animationDuration = `${duration}s`;
        if (delay) track.style.animationDelay = `${delay}s`;

        // Duplicate for infinite scroll
        const allItems = [...items, ...items, ...items, ...items];

        allItems.forEach(q => {
            const tag = document.createElement('button');
            tag.className = 'chat-tag';
            tag.textContent = q;
            tag.onclick = () => sendMessage(q);
            track.appendChild(tag);
        });

        wrapper.appendChild(track);
        parent.appendChild(wrapper);
    }

    async function sendMessage(text) {
        if (!text.trim()) return;

        // Add User Message
        addMessage(text, 'user');
        input.value = '';

        // Show Loading Bubble
        const loadingId = addLoadingMessage();
        messagesArea.scrollTop = messagesArea.scrollHeight;

        try {
            const response = await fetch('http://localhost:8000/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: text,
                    history: chatHistory
                })
            });

            const data = await response.json();
            removeMessage(loadingId);

            if (data.error) {
                addMessage("⚠️ " + data.error, 'bot');
            } else {
                addMessage(data.reply, 'bot');
                chatHistory.push({ role: "user", parts: [{ text: text }] });
                chatHistory.push({ role: "model", parts: [{ text: data.reply }] });
            }

        } catch (err) {
            removeMessage(loadingId);
            addMessage("😵 Can't reach the brain server! Is `server.py` running?", 'bot');
            console.error(err);
        }
    }

    function addMessage(text, sender) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${sender}-message`;

        // Convert **bold** and handle newlines as paragraphs
        let formattedText = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

        // Split by double newlines for paragraphs, or single newlines for breaks
        formattedText = formattedText.split('\n').filter(line => line.trim() !== '')
            .map(line => `<p>${line}</p>`)
            .join('');

        msgDiv.innerHTML = formattedText;
        messagesArea.appendChild(msgDiv);
        messagesArea.scrollTop = messagesArea.scrollHeight;
    }

    function addLoadingMessage() {
        const id = 'msg-' + Date.now();
        const msgDiv = document.createElement('div');
        msgDiv.id = id;
        msgDiv.className = 'message bot-message loading-message';
        msgDiv.innerHTML = '<span class="dot">.</span><span class="dot">.</span><span class="dot">.</span>';
        messagesArea.appendChild(msgDiv);
        return id;
    }

    function removeMessage(id) {
        const el = document.getElementById(id);
        if (el) el.remove();
    }
}

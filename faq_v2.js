console.log("faq.js module loaded");
export const faqs = [
    {
        question: "How does the PC understand my finger's exact movement from the camera !?",
        answer: "A video is actually many images shown very fast. The computer compares each frame and measures how pixels move. This is called motion tracking, and it's powered by math and algorithms.",
        position: { side: 'left', top: '15%' },
        color: '#9b62e5' // Purple
    },
    {
        question: "How does AI know the difference between my fingers and my face?",
        answer: "AI models are trained using thousands of labeled images. They learn shapes, edges, and patterns that match hands or faces. Over time, the model gets better at telling them apart accurately.",
        position: { side: 'left', top: '40%' },
        color: '#ffcc00' // Yellow
    },
    {
        question: "How fast does the computer process all this information?",
        answer: "This system works in milliseconds. It uses optimized math and sometimes your device's GPU to stay fast. That's why you see results almost instantly.",
        position: { side: 'left', top: '65%' },
        color: '#ff6b9d' // Pink
    },
    {
        question: "Is this using Machine Learning or just normal programming?",
        answer: "It uses both. Traditional code controls the flow, while Machine Learning models do the recognition. Think of it as rules + learning working together.",
        position: { side: 'right', top: '25%' },
        color: '#4ecdc4' // Teal
    },
    {
        question: "How does the system know which sound to play at a certain distance?",
        answer: "The camera measures distance using pixel positions and scale. That distance is mapped to a pitch value using math. Closer movement = higher pitch, farther movement = lower pitch.",
        position: { side: 'right', top: '55%' },
        color: '#95e1d3' // Mint
    },
    {
        question: "How does the system ignore objects that are not fingers?",
        answer: "The AI is trained on finger shapes and movement patterns. If an object doesn't match size, shape, or motion rules, it's ignored. This filtering helps the system focus only on real finger-like inputs.",
        position: { side: 'right', top: '80%' },
        color: '#f38181' // Coral
    }
];

export function initTooltips() {
    console.log("Initializing tooltips...");
    const container = document.createElement('div');
    container.id = 'faq-container';

    const renderDiv = document.getElementById('renderDiv');
    if (renderDiv) {
        renderDiv.appendChild(container);
        console.log("Appended faq-container to renderDiv");
    } else {
        document.body.appendChild(container);
        console.log("Appended faq-container to body (renderDiv not found)");
    }

    faqs.forEach((faq, index) => {
        console.log(`Creating FAQ item ${index}:`, faq);
        const item = document.createElement('div');
        item.className = 'faq-item';
        item.style.top = faq.position.top;
        item.style[faq.position.side] = '20px';

        const button = document.createElement('div');
        button.className = 'faq-button';
        button.style.setProperty('--faq-color', faq.color);
        button.innerHTML = '<span class="faq-icon-text">i</span>';

        const tooltip = document.createElement('div');
        tooltip.className = 'faq-tooltip';
        if (faq.position.side === 'right') {
            tooltip.classList.add('faq-tooltip-left');
        }
        tooltip.innerHTML = `
            <div class="faq-question"><strong>Que:</strong> ${faq.question}</div>
            <div class="faq-answer"><strong>Answer:</strong> ${faq.answer}</div>
        `;

        item.appendChild(button);
        item.appendChild(tooltip);
        container.appendChild(item);

        // Toggle tooltip on hover
        item.addEventListener('mouseenter', () => {
            tooltip.classList.add('active');
        });

        item.addEventListener('mouseleave', () => {
            tooltip.classList.remove('active');
        });

        // Mobile support: toggle on click
        button.addEventListener('click', (e) => {
            e.stopPropagation();
            tooltip.classList.toggle('active');
        });
    });

    // Close all tooltips when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.faq-item')) {
            document.querySelectorAll('.faq-tooltip').forEach(t => t.classList.remove('active'));
        }
    });
}

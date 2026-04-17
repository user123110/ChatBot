class ChatBot {
    constructor() {
        this.messagesContainer = document.getElementById('chatMessages');
        this.messageInput = document.getElementById('messageInput');
        this.sendBtn = document.getElementById('sendBtn');
        this.themeBtn = document.getElementById('themeBtn');
        this.quickBtns = document.querySelectorAll('.quick-btn');
        
        this.responses = {
            greetings: [
                "Hello! How can I help you today? 😊",
                "Hi there! What's up? 👋",
                "Hey! Great to see you! 🌟",
                "Hello friend! Ready to chat? 🚀"
            ],
            programming: {
                "javascript": [
                    "JavaScript is a versatile programming language used for web development. It's the language of the web! 🌐✨",
                    "JS powers interactive websites. It runs in browsers and Node.js servers. What specific aspect interests you?"
                ],
                "closures": [
                    "Closures are functions that remember their outer scope's variables even after the outer function finishes. 🧠",
                    "Example: function outer() { let x = 10; return function inner() { return x; }; } const closure = outer(); console.log(closure()); // 10"
                ],
                "flex": [
                    "To center a div with Flexbox: display: flex; justify-content: center; align-items: center; 🎯",
                    "Perfect for responsive layouts! Add flex-direction: column; for vertical centering too."
                ],
                "default": [
                    "That's interesting! I know greetings and programming topics like JavaScript, closures, and CSS Flexbox. Try those! 🤖",
                    "I'm here to help with programming questions or casual chat. What would you like to know?"
                ]
            }
        };
        
        this.init();
    }
    
    init() {
        this.sendBtn.addEventListener('click', () => this.sendMessage());
        this.messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });
        
        this.quickBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const message = btn.dataset.message;
                this.messageInput.value = message;
                this.sendMessage();
            });
        });
        
        this.themeBtn.addEventListener('click', () => this.toggleTheme());
        
        // Focus input on load
        this.messageInput.focus();
    }
    
    sendMessage() {
        const message = this.messageInput.value.trim();
        if (!message) return;
        
        this.addMessage(message, 'user');
        this.messageInput.value = '';
        
        setTimeout(() => {
            const botResponse = this.getResponse(message.toLowerCase());
            this.addMessage(botResponse, 'bot');
        }, 800);
    }
    
    getResponse(message) {
        // Check for greetings
        if (['hello', 'hi', 'hey', 'good morning', 'good afternoon'].some(g => message.includes(g))) {
            return this.responses.greetings[Math.floor(Math.random() * this.responses.greetings.length)];
        }
        
        // Check programming questions
        for (const [key, responses] of Object.entries(this.responses.programming)) {
            if (key !== 'default' && message.includes(key)) {
                return responses[Math.floor(Math.random() * responses.length)];
            }
        }
        
        return this.responses.programming.default[Math.floor(Math.random() * this.responses.programming.default.length)];
    }
    
    addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        contentDiv.textContent = text;
        
        messageDiv.appendChild(contentDiv);
        this.messagesContainer.appendChild(messageDiv);
        
        this.scrollToBottom();
    }
    
    scrollToBottom() {
        this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
    }
    
    toggleTheme() {
        const body = document.body;
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    }
}

// Load saved theme
document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.body.setAttribute('data-theme', savedTheme);
    new ChatBot();
});

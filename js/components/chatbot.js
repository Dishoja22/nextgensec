// Chatbot Component
window.components = window.components || {};

window.components.chatbot = {
    apiKey: 'AIzaSyC0DeKpx2EYmnsLzY-KVc4zMePko4RA6_w', // Key provided by user
    isOpen: false,
    isThinking: false,
    
    // System prompt sets context for Gemini
    systemPrompt: `You are PhishShield AI, an expert cybersecurity assistant integrated into a training platform.
Your goals:
1. Help users understand cybersecurity concepts (phishing, malware, passwords).
2. Keep responses brief, encouraging, and easy to read (use short paragraphs and bullet points).
3. Do not format with markdown beyond bold, italics, and lists, as the frontend uses a simple parser.
4. If a user asks a non-security related question, gently steer them back to cybersecurity.
5. Be professional but slightly conversational.`,

    chatHistory: [],

    init() {
        this.cacheDOM();
        this.bindEvents();
        
        // Add initial greeting to history
        this.chatHistory.push({
            role: 'model',
            parts: [{text: "Hello! I'm your PhishShield AI assistant. I can help analyze suspicious emails, explain cybersecurity concepts, or guide you through the lessons. How can I help you stay secure today?"}]
        });
    },

    cacheDOM() {
        this.btnToggle = document.getElementById('toggle-chat-btn');
        this.btnClose = document.getElementById('close-chat-btn');
        this.window = document.getElementById('chatbot-window');
        this.form = document.getElementById('chat-form');
        this.input = document.getElementById('chat-input');
        this.messagesContainer = document.getElementById('chat-messages');
        this.submitBtn = this.form.querySelector('button');
    },

    bindEvents() {
        if(this.btnToggle) this.btnToggle.addEventListener('click', () => this.toggle());
        if(this.btnClose) this.btnClose.addEventListener('click', () => this.toggle());
        
        if(this.form) {
            this.form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleSubmit();
            });
        }
    },

    toggle() {
        this.isOpen = !this.isOpen;
        
        if (this.isOpen) {
            this.window.classList.remove('hidden');
            // Trigger animation
            requestAnimationFrame(() => {
                this.window.classList.remove('scale-95', 'opacity-0');
                this.window.classList.add('scale-100', 'opacity-100');
                this.input.focus();
            });
            this.btnToggle.classList.add('scale-0');
        } else {
            this.window.classList.remove('scale-100', 'opacity-100');
            this.window.classList.add('scale-95', 'opacity-0');
            this.btnToggle.classList.remove('scale-0');
            
            setTimeout(() => {
                this.window.classList.add('hidden');
            }, 300);
        }
    },

    async handleSubmit() {
        const text = this.input.value.trim();
        if (!text || this.isThinking) return;

        // Clear input
        this.input.value = '';
        
        // Disable input while processing
        this.setLoading(true);

        // Add user message to UI
        this.addMessage(text, 'user');

        // Prepare request
        this.chatHistory.push({
            role: 'user',
            parts: [{ text: text }]
        });

        this.showTypingIndicator();

        try {
            const botResponse = await this.callGeminiAPI();
            this.removeTypingIndicator();
            
            // Add to history
            this.chatHistory.push({
                role: 'model',
                parts: [{ text: botResponse }]
            });

            // Add to UI
            this.addMessage(botResponse, 'bot');
            
        } catch (error) {
            console.error('Chatbot Error:', error);
            this.removeTypingIndicator();
            this.addMessage('I apologize, but my connection to the threat intelligence network was disrupted. Let\'s try that again later.', 'bot');
            
            // Remove the failed user prompt from history to not break continuity
            this.chatHistory.pop();
        } finally {
            this.setLoading(false);
            this.input.focus();
        }
    },

    async callGeminiAPI() {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${this.apiKey}`;
        
        // Format history for Gemini API
        // Exclude system prompt from history, pass it in systemInstruction
        const history = [...this.chatHistory];

        const payload = {
            systemInstruction: {
                parts: [{ text: this.systemPrompt }]
            },
            contents: history,
            generationConfig: {
                temperature: 0.7,
                maxOutputTokens: 250, // Keep responses short for the sidebar chat
            }
        };

        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            const err = await response.json();
            throw new Error(err.error?.message || 'API Request failed');
        }

        const data = await response.json();
        
        // Extract text response
        if (data.candidates && data.candidates[0] && data.candidates[0].content) {
             return data.candidates[0].content.parts[0].text;
        } else {
             throw new Error('Unexpected API response structure');
        }
    },

    addMessage(text, sender) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `flex gap-3 animate-fade-in ${sender === 'user' ? 'flex-row-reverse' : ''}`;
        
        let avatar, bgClass, textClass, radiusClass;
        
        if (sender === 'user') {
            avatar = `<div class="h-8 w-8 rounded-full bg-gradient-to-tr from-neon-purple to-neon-blue flex-shrink-0 flex items-center justify-center text-white text-xs font-bold shadow-lg">UD</div>`;
            bgClass = 'bg-neon-blue/20 border-neon-blue/30';
            textClass = 'text-white';
            radiusClass = 'rounded-2xl rounded-tr-none';
            
            // User text is raw text
            text = this.escapeHtml(text);
        } else {
            avatar = `<div class="h-8 w-8 rounded-full bg-neon-blue/20 flex-shrink-0 flex items-center justify-center text-neon-blue border border-neon-blue/30 shadow-neon"><i class="fa-solid fa-robot text-xs"></i></div>`;
            bgClass = 'bg-slate-800 border-slate-700/50';
            textClass = 'text-slate-200';
            radiusClass = 'rounded-2xl rounded-tl-none';
            
            // Simple markdown parser for bot
            text = this.parseSimpleMarkdown(text);
        }

        msgDiv.innerHTML = `
            ${avatar}
            <div class="${bgClass} ${textClass} ${radiusClass} p-3 text-sm shadow-sm border leading-relaxed break-words overflow-hidden max-w-[85%]">
                ${text}
            </div>
        `;

        this.messagesContainer.appendChild(msgDiv);
        this.scrollToBottom();
    },

    showTypingIndicator() {
        const msgDiv = document.createElement('div');
        msgDiv.id = 'typing-indicator';
        msgDiv.className = 'flex gap-3 animate-fade-in';
        
        msgDiv.innerHTML = `
            <div class="h-8 w-8 rounded-full bg-neon-blue/20 flex-shrink-0 flex items-center justify-center text-neon-blue border border-neon-blue/30 shadow-neon">
                <i class="fa-solid fa-robot text-xs"></i>
            </div>
            <div class="bg-slate-800 border border-slate-700/50 rounded-2xl rounded-tl-none p-4 shadow-sm flex items-center gap-1.5 w-16">
                <div class="w-1.5 h-1.5 bg-neon-blue rounded-full typing-dot"></div>
                <div class="w-1.5 h-1.5 bg-neon-blue rounded-full typing-dot"></div>
                <div class="w-1.5 h-1.5 bg-neon-blue rounded-full typing-dot"></div>
            </div>
        `;

        this.messagesContainer.appendChild(msgDiv);
        this.scrollToBottom();
    },

    removeTypingIndicator() {
        const ind = document.getElementById('typing-indicator');
        if (ind) ind.remove();
    },

    setLoading(isLoading) {
        this.isThinking = isLoading;
        this.input.disabled = isLoading;
        this.submitBtn.disabled = isLoading;
        if (isLoading) {
            this.input.classList.add('opacity-50');
            this.submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin text-sm"></i>';
        } else {
            this.input.classList.remove('opacity-50');
            this.submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane text-sm"></i>';
        }
    },

    scrollToBottom() {
        this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
    },

    escapeHtml(unsafe) {
        return unsafe
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    },
    
    // Fallback simple markdown parser if marked.js isn't available
    parseSimpleMarkdown(text) {
        if (window.marked) {
            // Configure marked to be safe and simple
            marked.setOptions({
                breaks: true,
                gfm: true
            });
            // Custom renderer to add Tailwind classes to lists
            const renderer = new marked.Renderer();
            renderer.list = function(body, ordered) {
                const type = ordered ? 'ol' : 'ul';
                const style = ordered ? 'list-decimal' : 'list-disc';
                return \`<\${type} class="\${style} ml-4 my-2 space-y-1">\${body}</\${type}>\`;
            };
            return DOMPurify.sanitize(marked.parse(text, { renderer })); // Ideal case, needs DOMPurify
        }

        // Fallback simple regex parsing
        let html = text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/```([\s\S]*?)```/g, '<pre class="bg-dark p-2 rounded text-xs overflow-x-auto my-2 border border-slate-700"><code>$1</code></pre>')
            .replace(/`([^`]+)`/g, '<code class="bg-dark px-1 py-0.5 rounded text-neon-purple text-xs border border-slate-700">$1</code>')
            .replace(/\n\n/g, '</p><p class="mb-2">')
            .replace(/\n\s*-\s(.*?)/g, '<li class="ml-4 list-disc marker:text-neon-blue">$1</li>')
            .replace(/\n\s*\*\s(.*?)/g, '<li class="ml-4 list-disc marker:text-neon-blue">$1</li>');
            
        // Wrap lists (very basic)
        html = html.replace(/(<li.*?(?:<\/li>)?)+/g, match => `<ul class="my-2 space-y-1">${match}</ul>`);

        return `<p class="mb-2">${html}</p>`;
    }
};

// Initialize chatbot when DOM is fully loaded alongside the main app
document.addEventListener('DOMContentLoaded', () => {
    // Add small delay to ensure chat doesn't block main render
    setTimeout(() => {
        window.components.chatbot.init();
    }, 500);
});

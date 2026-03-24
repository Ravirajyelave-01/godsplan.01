// AI Voice Assistant - Production Ready
// Mobile-first, Vercel deployable, Web Speech API

class VoiceAssistant {
    constructor() {
        this.recognition = null;
        this.synthesis = window.speechSynthesis;
        this.isListening = false;
        this.chatMessages = document.getElementById('chatMessages');
        this.statusText = document.getElementById('statusText');
        this.statusIndicator = document.getElementById('statusIndicator');
        this.micButton = document.getElementById('micButton');
        this.micContainer = document.getElementById('micContainer');
        this.micPulse = document.getElementById('micPulse');
        
        this.init();
    }
    
    init() {
        // Check browser support
        if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
            this.showStatus('Speech recognition not supported in this browser');
            return;
        }
        
        // Initialize recognition
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        this.recognition = new SpeechRecognition();
        this.recognition.continuous = false;
        this.recognition.interimResults = false;
        this.recognition.lang = 'en-US';
        
        this.recognition.onstart = () => this.onListeningStart();
        this.recognition.onresult = (event) => this.onSpeechResult(event);
        this.recognition.onend = () => this.onListeningEnd();
        this.recognition.onerror = (event) => this.onError(event);
        
        // Button events
        this.micButton.addEventListener('click', () => this.toggleListening());
        
        // Show ready state
        this.showStatus('Tap the mic to speak');
    }
    
    toggleListening() {
        if (this.isListening) {
            this.stopListening();
        } else {
            this.startListening();
        }
    }
    
    async startListening() {
        try {
            this.isListening = true;
            this.micButton.classList.add('active');
            this.micPulse.style.display = 'block';
            this.recognition.start();
        } catch (error) {
            console.error('Error starting recognition:', error);
            this.onError({ error: 'network' });
        }
    }
    
    stopListening() {
        this.isListening = false;
        this.recognition.stop();
    }
    
    onListeningStart() {
        this.showStatus('Listening...');
        this.statusIndicator.classList.add('listening');
    }
    
    onListeningEnd() {
        this.isListening = false;
        this.micButton.classList.remove('active');
        this.micPulse.style.display = 'none';
        this.statusIndicator.classList.remove('listening');
        setTimeout(() => {
            this.showStatus('Tap the mic to speak');
        }, 1500);
    }
    
    onSpeechResult(event) {
        const transcript = event.results[0][0].transcript.toLowerCase().trim();
        
        // Add user message
        this.addMessage('user', transcript);
        this.showStatus('Processing...');
        
        // Process command
        this.processCommand(transcript).then(response => {
            this.handleResponse(response);
        });
    }
    
    async processCommand(query) {
        // Command matching - prioritized actions
        if (query.includes('youtube') || query.includes('you tube')) {
            if (query.includes('play') || query.match(/play.*(?:youtube|song)/i)) {
                const songMatch = query.match(/(?:play|song).*?(?:on youtube)? (.+)/i) || query.match(/play (.+)/i);
                const song = songMatch ? songMatch[1] : '';
                const searchQuery = song ? `${song} music` : 'youtube music';
                return {
                    type: 'url',
                    url: `https://www.youtube.com/results?search_query=${encodeURIComponent(searchQuery)}`,
                    speak: `Opening YouTube to play ${song || 'music'}`
                };
            }
            return {
                type: 'url',
                url: 'https://www.youtube.com/',
                speak: 'Opening YouTube'
            };
        }
        
        if (query.includes('weather')) {
            return {
                type: 'url',
                url: 'https://www.google.com/search?q=weather',
                speak: 'Opening weather'
            };
        }
        
        // Fallback: Google search
        const searchQuery = query.replace(/\\b(?:open|search|google)\\b/gi, '').trim();
        return {
            type: 'search',
            url: `https://www.google.com/search?q=${encodeURIComponent(searchQuery)}`,
            speak: `Searching for ${searchQuery}`
        };
    }
    
    async handleResponse(response) {
        this.addMessage('assistant', response.speak);
        
        // Speak response
        this.speak(response.speak);
        
        // Handle action
        if (response.type === 'url') {
            // Open in new tab
            window.open(response.url, '_blank', 'noopener,noreferrer');
        }
        
        setTimeout(() => {
            this.showStatus('Tap the mic to speak');
        }, 3000);
    }
    
    speak(text) {
        if (this.synthesis.speaking) {
            this.synthesis.cancel();
        }
        
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.9;
        utterance.pitch = 1.1;
        utterance.volume = 0.8;
        utterance.lang = 'en-US';
        
        this.synthesis.speak(utterance);
    }
    
    onError(event) {
        let message = 'Error occurred';
        
        switch(event.error) {
            case 'no-speech':
                message = 'No speech detected';
                break;
            case 'audio-capture':
                message = 'No microphone found';
                break;
            case 'not-allowed':
                message = 'Microphone permission denied';
                break;
            case 'network':
                message = 'Network error';
                break;
        }
        
        this.showStatus(message);
        this.onListeningEnd();
    }
    
    showStatus(text) {
        this.statusText.textContent = text;
    }
    
    addMessage(sender, text) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        if (text === 'Processing...') {
            messageDiv.innerHTML = `
                <div class="loading">
                    ${text}
                    <div class="dots">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </div>
            `;
        } else {
            messageDiv.textContent = text;
        }
        
        this.chatMessages.appendChild(messageDiv);
        this.scrollToBottom();
    }
    
    scrollToBottom() {
        this.chatContainer.scrollTop = this.chatMessages.scrollHeight;
    }
}

// Initialize app when DOM loads
document.addEventListener('DOMContentLoaded', () => {
    new VoiceAssistant();
});

// Prevent zoom on iOS
document.addEventListener('touchstart', function(event) {
    if (event.touches.length > 1) {
        event.preventDefault();
    }
}, { passive: false });

let lastTouchEnd = 0;
document.addEventListener('touchend', function(event) {
    const now = (new Date()).getTime();
    if (now - lastTouchEnd <= 300) {
        event.preventDefault();
    }
    lastTouchEnd = now;
}, false);

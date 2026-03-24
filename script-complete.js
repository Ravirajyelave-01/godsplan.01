// COMPLETE AI Voice Assistant with Q&A + Commands
// No popups, direct navigation, 10+ Q&A responses

let recognition = null;
let synth = window.speechSynthesis;

document.addEventListener('DOMContentLoaded', function() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
        document.getElementById('statusText').textContent = "Speech Recognition not supported";
        return;
    }
    
    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";
    
    recognition.onstart = () => {
        console.log("🔴 Listening...");
        document.getElementById('statusText').textContent = "Listening...";
        document.getElementById('statusIndicator').classList.add('listening');
        document.getElementById('micButton').classList.add('active');
        document.getElementById('micPulse').style.display = 'block';
    };
    
    recognition.onresult = (event) => {
        console.log("🔴 Result:", event.results);
        const command = event.results[0][0].transcript.toLowerCase().trim();
        console.log("🔴 Command:", command);
        
        addMessage('user', command);
        document.getElementById('statusText').textContent = "Processing...";
        
        setTimeout(() => handleCommand(command), 500);
    };
    
    recognition.onerror = (event) => {
        console.error("🔴 Error:", event.error);
        document.getElementById('statusText').textContent = "Error: " + event.error;
    };
    
    recognition.onend = () => {
        document.getElementById('statusIndicator').classList.remove('listening');
        document.getElementById('micButton').classList.remove('active');
        document.getElementById('micPulse').style.display = 'none';
        setTimeout(() => {
            document.getElementById('statusText').textContent = "Tap the mic to speak";
        }, 1500);
    };
    
    document.getElementById('micButton').addEventListener('click', () => {
        console.log("🔴 Mic click");
        recognition.start();
    });
});

function handleCommand(command) {
    console.log("🔴 Handling:", command);
    
    // 1. PREDEFINED Q&A FIRST (MANDATORY 10 QUESTIONS)
    if(command.includes("who are you")){
        const response = "I am your AI voice assistant created for your final year project.";
        addMessage('assistant', response);
        setTimeout(() => speak(response), 300);
        return;
    }
    else if(command.includes("what is your name")){
        const response = "My name is your personal AI assistant.";
        addMessage('assistant', response);
        setTimeout(() => speak(response), 300);
        return;
    }
    else if(command.includes("who created you")){
        const response = "I was created by a developer as a final year project.";
        addMessage('assistant', response);
        setTimeout(() => speak(response), 300);
        return;
    }
    else if(command.includes("what is artificial intelligence") || command.includes("what is ai")){
        const response = "Artificial intelligence is the simulation of human intelligence in machines that are programmed to think and learn.";
        addMessage('assistant', response);
        setTimeout(() => speak(response), 300);
        return;
    }
    else if(command.includes("what is machine learning")){
        const response = "Machine learning is a subset of artificial intelligence that allows systems to learn and improve from experience without being explicitly programmed.";
        addMessage('assistant', response);
        setTimeout(() => speak(response), 300);
        return;
    }
    else if(command.includes("what is python")){
        const response = "Python is a high level programming language known for its simplicity and readability.";
        addMessage('assistant', response);
        setTimeout(() => speak(response), 300);
        return;
    }
    else if(command.includes("what is web development")){
        const response = "Web development is the process of creating and maintaining websites and web applications.";
        addMessage('assistant', response);
        setTimeout(() => speak(response), 300);
        return;
    }
    else if(command.includes("what is your purpose")){
        const response = "My purpose is to assist you with tasks using voice commands.";
        addMessage('assistant', response);
        setTimeout(() => speak(response), 300);
        return;
    }
    else if(command.includes("hello") || command.includes("hi")){
        const response = "Hello, how can I help you today?";
        addMessage('assistant', response);
        setTimeout(() => speak(response), 300);
        return;
    }
    else if(command.includes("how are you")){
        const response = "I am functioning perfectly and ready to assist you.";
        addMessage('assistant', response);
        setTimeout(() => speak(response), 300);
        return;
    }
    
    // 2. COMMANDS (existing functionality)
    if(command.includes("open youtube")){
        const response = "Opening YouTube";
        addMessage('assistant', response);
        speak(response);
        window.location.href = "https://www.youtube.com";
        return;
    }
    else if(command.includes("play")){
        let song = command.replace("play", "").trim();
        const response = "Playing " + song;
        addMessage('assistant', response);
        speak(response);
        window.location.href = "https://www.youtube.com/results?search_query=" + encodeURIComponent(song);
        return;
    }
    else if(command.includes("weather")){
        const response = "Showing weather";
        addMessage('assistant', response);
        speak(response);
        window.location.href = "https://www.google.com/search?q=weather";
        return;
    }
    else{
        let query = command.replace(/^(open|search|google|what is|who is)/gi, "").trim();
        const response = "Searching Google for " + query;
        addMessage('assistant', response);
        speak(response);
        window.location.href = "https://www.google.com/search?q=" + encodeURIComponent(query);
        return;
    }
}

function speak(text) {
    console.log("🔴 Speaking:", text);
    if (synth.speaking) synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = 0.9;
    utterance.pitch = 1.0;
    utterance.volume = 0.9;
    synth.speak(utterance);
}

function addMessage(sender, text) {
    const div = document.createElement('div');
    div.className = `message ${sender}-message`;
    div.textContent = text;
    document.getElementById('chatMessages').appendChild(div);
    document.getElementById('chatContainer').scrollTop = document.getElementById('chatMessages').scrollHeight;
}

console.log("✅ Complete AI Voice Assistant loaded with Q&A + Commands");

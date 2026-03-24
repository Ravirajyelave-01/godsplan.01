// FIXED AI Voice Assistant - Debugged & Popup-Safe Version
// Works on Chrome, localhost:3000, Vercel HTTPS

let recognition = null;
let newWindow = null;
let synth = window.speechSynthesis;

document.addEventListener('DOMContentLoaded', function() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
        document.getElementById('statusText').textContent = "Speech Recognition not supported in this browser";
        return;
    }
    
    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";
    
    // CRITICAL EVENT HANDLERS
    recognition.onstart = () => {
        console.log("🔴 Listening started");
        document.getElementById('statusText').textContent = "Listening...";
        document.getElementById('statusIndicator').classList.add('listening');
        document.getElementById('micButton').classList.add('active');
    };
    
    recognition.onresult = (event) => {
        console.log("🔴 Raw result:", event.results);
        const command = event.results[0][0].transcript.toLowerCase().trim();
        console.log("🔴 Transcript:", command);
        
        // Add user message
        addMessage('user', command);
        document.getElementById('statusText').textContent = "Processing...";
        
        handleCommand(command);
    };
    
    recognition.onerror = (event) => {
        console.error("🔴 Error:", event.error);
        let msg = "Error occurred";
        switch(event.error) {
            case 'no-speech': msg = "No speech detected"; break;
            case 'audio-capture': msg = "No microphone"; break;
            case 'not-allowed': msg = "Permission denied"; break;
        }
        document.getElementById('statusText').textContent = msg;
    };
    
    recognition.onend = () => {
        console.log("🔴 Recognition ended");
        document.getElementById('statusIndicator').classList.remove('listening');
        document.getElementById('micButton').classList.remove('active');
        document.getElementById('micPulse').style.display = 'none';
        setTimeout(() => {
            document.getElementById('statusText').textContent = "Tap the mic to speak";
        }, 1500);
    };
    
    // MIC BUTTON - CRITICAL USER GESTURE
    document.getElementById('micButton').addEventListener('click', function() {
        console.log("🔴 Mic clicked");
        // FIX POPUP BLOCK: Open blank window on user gesture
        if (!newWindow || newWindow.closed) {
            newWindow = window.open("", "_blank", "noopener,noreferrer");
        }
        recognition.start();
    });
});

function handleCommand(command) {
    console.log("🔴 Processing command:", command);
    
    let response = { speak: "", url: "" };
    
    // EXACT COMMAND LOGIC
    if(command.includes("open youtube")){
        response.speak = "Opening YouTube";
        response.url = "https://www.youtube.com";
    }
    else if(command.includes("play")){
        let song = command.replace(/play/gi, "").trim();
        if(song.includes("youtube")) song = song.replace(/youtube/gi, "").trim();
        response.speak = "Playing " + song;
        response.url = "https://www.youtube.com/results?search_query=" + encodeURIComponent(song);
    }
    else if(command.includes("weather")){
        response.speak = "Showing weather";
        response.url = "https://www.google.com/search?q=weather";
    }
    else{
        let query = command.replace(/^(open|search|google|what is|who is)/gi, "").trim();
        response.speak = "Searching for " + query;
        response.url = "https://www.google.com/search?q=" + encodeURIComponent(query);
    }
    
    // EXECUTE
    addMessage('assistant', response.speak);
    speak(response.speak);
    
    if(newWindow && !newWindow.closed) {
        newWindow.location.href = response.url;
        newWindow.focus();
        console.log("🔴 Opened:", response.url);
    } else {
        alert("Popup blocked! Check browser popup settings.");
        // Fallback
        window.open(response.url, '_blank', 'noopener,noreferrer');
    }
    
    setTimeout(() => {
        document.getElementById('statusText').textContent = "Tap the mic to speak";
    }, 3000);
}

function speak(text) {
    console.log("🔴 Speaking:", text);
    if (synth.speaking) {
        synth.cancel();
    }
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
    
    // Processing animation for processing state (handled separately)
}

// Keep mic pulse working
document.getElementById('micPulse').style.display = 'none';

console.log("✅ AI Voice Assistant loaded - Check console for debug logs");

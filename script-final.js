// FINAL FIXED AI Voice Assistant - No Popups, Direct Navigation
// Works on Chrome, Mobile, WebView, Vercel

let recognition = null;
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
    
    recognition.onstart = () => {
        console.log("🔴 Listening started");
        document.getElementById('statusText').textContent = "Listening...";
        document.getElementById('statusIndicator').classList.add('listening');
        document.getElementById('micButton').classList.add('active');
        document.getElementById('micPulse').style.display = 'block';
    };
    
    recognition.onresult = (event) => {
        console.log("🔴 Raw result:", event.results);
        const command = event.results[0][0].transcript.toLowerCase().trim();
        console.log("🔴 Transcript:", command);
        
        addMessage('user', command);
        document.getElementById('statusText').textContent = "Processing...";
        
        handleCommand(command);
    };
    
    recognition.onerror = (event) => {
        console.error("🔴 Error:", event.error);
        let msg = "Error: " + event.error;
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
    
    document.getElementById('micButton').addEventListener('click', function() {
        console.log("🔴 Mic clicked");
        recognition.start();
    });
});

function handleCommand(command) {
    console.log("🔴 Processing command:", command);
    
    command = command.toLowerCase();
    
    if(command.includes("open youtube")){
        speak("Opening YouTube");
        window.location.href = "https://www.youtube.com";
        return;
    }

    else if(command.includes("play")){
        let song = command.replace("play", "").trim();
        speak("Playing " + song);
        window.location.href = "https://www.youtube.com/results?search_query=" + encodeURIComponent(song);
        return;
    }

    else if(command.includes("weather")){
        speak("Showing weather");
        window.location.href = "https://www.google.com/search?q=weather";
        return;
    }

    else{
        let query = command.replace(/^(open|search|google|what is|who is)/gi, "").trim();
        speak("Searching Google");
        window.location.href = "https://www.google.com/search?q=" + encodeURIComponent(query);
        return;
    }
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
}

console.log("✅ FINAL AI Voice Assistant loaded - No popups, direct navigation");

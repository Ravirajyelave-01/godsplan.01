// ENHANCED AI Voice Assistant - Full Academic Q&A + Commands
// Final Year Project Demo Ready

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

async function handleCommand(command) {
    console.log("🔴 Handling:", command);
    
    command = command.toLowerCase().trim();
    
    // EXTENDED ACADEMIC/TECHNICAL Q&A (22 responses)
    if(command.includes("who are you")){
        respond("I am an AI voice assistant developed as a final year project.");
    }
    else if(command.includes("what is your name")){
        respond("I am your personal AI assistant.");
    }
    else if(command.includes("who created you")){
        respond("I was created by a student as a final year project.");
    }
    else if(command.includes("what is artificial intelligence") || command.includes("what is ai")){
        respond("Artificial intelligence is the simulation of human intelligence in machines.");
    }
    else if(command.includes("what is machine learning")){
        respond("Machine learning is a subset of AI that enables systems to learn from data.");
    }
    else if(command.includes("what is deep learning")){
        respond("Deep learning is a type of machine learning based on neural networks with multiple layers.");
    }
    else if(command.includes("what is python")){
        respond("Python is a high level programming language known for simplicity and readability.");
    }
    else if(command.includes("what is html")){
        respond("HTML is the standard markup language used to create web pages.");
    }
    else if(command.includes("what is css")){
        respond("CSS is used to style and design web pages.");
    }
    else if(command.includes("what is javascript")){
        respond("JavaScript is a programming language used to create interactive web applications.");
    }
    else if(command.includes("what is web development")){
        respond("Web development is the process of building websites and web applications.");
    }
    else if(command.includes("what is cloud computing")){
        respond("Cloud computing is the delivery of computing services over the internet.");
    }
    else if(command.includes("what is database")){
        respond("A database is an organized collection of data that can be accessed and managed easily.");
    }
    else if(command.includes("what is api")){
        respond("An API is a set of rules that allows different software applications to communicate with each other.");
    }
    else if(command.includes("what is your purpose")){
        respond("My purpose is to assist users using voice commands.");
    }
    else if(command.includes("how does this project work") || command.includes("how does it work")){
        respond("This project uses speech recognition to convert voice into text, processes commands using logic, and responds using speech synthesis.");
    }
    else if(command.includes("what technologies are used") || command.includes("technologies used")){
        respond("This project uses HTML, CSS, JavaScript, and Web Speech API.");
    }
    else if(command.includes("what are the features") || command.includes("features of this project")){
        respond("The features include voice recognition, voice response, command execution, and intelligent question answering.");
    }
    else if(command.includes("what are the limitations") || command.includes("limitations")){
        respond("This system depends on internet connectivity and browser support for speech recognition.");
    }
    else if(command.includes("future scope") || command.includes("future improvements")){
        respond("Future improvements include advanced AI models, multi-language support, and mobile app development.");
    }
    else if(command.includes("hello") || command.includes("hi")){
        respond("Hello, how can I help you?");
    }
    else if(command.includes("how are you")){
        respond("I am working perfectly and ready to assist you.");
    }
    
    // COMMANDS
    else if(command.includes("youtube") && (command.includes("search") || command.includes("search for") || command.match(/search.*on.*youtube/i))){
        let searchQuery = command.replace(/youtube|search|search for|on/gi, '').trim();
        if (!searchQuery) searchQuery = "popular music";
        const msg = `Searching YouTube for "${searchQuery}"`;
        speak(msg);
        addMessage('assistant', `🎥 ${msg}`);
        window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(searchQuery)}`, '_blank');
    }
    else if(command.includes("open youtube")){
        speak("Opening YouTube");
        addMessage('assistant', "Opening YouTube");
        window.open("https://www.youtube.com", '_blank');
    }
    else if(command.includes("play")){
        let song = command.replace("play", "").trim();
        const msg = "Playing " + song;
        speak(msg);
        addMessage('assistant', msg);
        window.location.href = "https://www.youtube.com/results?search_query=" + encodeURIComponent(song);
    }
    else if(command.includes("weather") || command.includes("what the whether") || command.includes("what's the weather")){
        speak("Checking the weather for you");
        addMessage('assistant', "🌤️ Checking weather");
        window.open("https://www.google.com/search?q=weather", '_blank');
    }
    
    else if(command.includes("flip coin") || command.includes("flip a coin")){
        const isHeads = Math.random() < 0.5;
        const result = isHeads ? "Heads" : "Tails";
        const msg = `The coin landed on ${result}!`;
        speak(msg);
        addMessage('assistant', `🪙 ${msg}`);
    }
    
    else if(command.includes("what is time") || command.includes("what time is it") || command.includes("what time") || command.includes("time")){
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
        const msg = `The current time is ${timeString}`;
        speak(msg);
        addMessage('assistant', `🕐 ${msg}`);
    }
    
    else if(command.includes("web info") || command.includes("web information")){
        speak("Opening web information search");
        addMessage('assistant', "🌐 Opening web info search");
        window.open("https://www.google.com/search?q=web+information", '_blank');
    }
    else if(command.includes("screenshot") || command.includes("take screenshot") || command.includes("capture screen")){
        speak("Taking screenshot...");
        addMessage('assistant', "📸 Taking screenshot...");
        
        try {
            html2canvas(document.body).then(canvas => {
                const link = document.createElement('a');
                link.download = `assistant-screenshot-${new Date().toISOString().slice(0,19).replace(/:/g, '-')}.png`;
                link.href = canvas.toDataURL();
                link.click();
                speak("Screenshot saved!");
                addMessage('assistant', "✅ Screenshot saved to Downloads");
            });
        } catch (error) {
            speak("Screenshot failed - needs html2canvas");
            addMessage('assistant', "❌ Screenshot failed");
        }
    }
    else if(command.includes("stop") || command.includes("bye") || command.includes("goodbye") || command.includes("exit")){
        speak("Goodbye! Have a great day!");
        addMessage('assistant', "👋 Goodbye! Have a great day!");
        recognition.stop();
        document.getElementById('statusText').textContent = "Stopped. Tap mic to restart";
    }
    else if (/\d+\s*[\+\-\*\/]\s*\d+/.test(command)) {
        try {
            // Extract and calculate math expression
            const mathExpr = command.match(/[\d\s\+\-\*\/\(\)]+/g)?.join(' ').trim();
            const result = eval(mathExpr);
            const msg = `Calculation result: ${result}`;
            speak(msg);
            addMessage('assistant', `🧮 ${mathExpr} = ${result}`);
        } catch (error) {
            speak("Sorry, I couldn't calculate that.");
            addMessage('assistant', "❌ Calculation error");
        }
    }
    
// WEB SEARCH Fallback - Detailed answers
    else if (command.includes("search web") || command.includes("google")) {
        const searchQuery = command.replace(/search web|google/gi, '').trim();
        document.getElementById('statusText').textContent = "Searching web...";
        addMessage('assistant', `🔍 Web search: ${searchQuery}`);
        
        getSearchAnswer(searchQuery).then(answer => {
            if (answer) {
                speak(answer);
                addMessage('assistant', answer);
            } else {
                speak(`Full web search for ${searchQuery}`);
                window.open(`https://www.google.com/search?q=${encodeURIComponent(searchQuery)}`, '_blank');
            }
            document.getElementById('statusText').textContent = "Ready";
        }).catch(error => {
            speak(`Searching full web for ${command}`);
            window.open(`https://www.google.com/search?q=${encodeURIComponent(command)}`, '_blank');
        });
    } else {
        // Regular fallback
        document.getElementById('statusText').textContent = "Searching web...";
        addMessage('assistant', "🔍 Searching web...");
        getSearchAnswer(command).then(answer => {
            if (answer) {
                speak(answer);
                addMessage('assistant', answer);
            } else {
                const msg = `Web search for "${command}"`;
                speak(msg);
                setTimeout(() => window.open(`https://www.google.com/search?q=${encodeURIComponent(command)}`, '_blank'), 500);
                addMessage('assistant', msg);
            }
            document.getElementById('statusText').textContent = "Ready";
        }).catch(() => {
            speak(`Full search for ${command}`);
            window.open(`https://www.google.com/search?q=${encodeURIComponent(command)}`, '_blank');
        });
    }
}

function respond(text) {
    speak(text);
    addMessage('assistant', text);
}

async function getSearchAnswer(query) {
    console.log('Searching:', query);
    // DuckDuckGo first for quick answers
    const ddgUrl = `https://api.duckduckgo.com/?q=${encodeURIComponent(query)}&format=json&no_html=1&skip_disambig=1`;
    
    try {
        const ddgResponse = await fetch(ddgUrl);
        if (ddgResponse.ok) {
            const data = await ddgResponse.json();
            console.log('DDG:', data);
            
            if (data.AbstractText) return `From web: ${data.AbstractText}`;
            if (data.RelatedTopics && data.RelatedTopics[0] && data.RelatedTopics[0].Text) {
                return `Web info: ${data.RelatedTopics[0].Text}`;
            }
            if (data.Definition) return data.Definition;
        }
    } catch (e) {
        console.log('DDG failed:', e);
    }
    
    // Fallback to Wikipedia detailed summary
    const wikiSearchUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/search?q=${encodeURIComponent(query)}`;
    try {
        const wikiSearchRes = await fetch(wikiSearchUrl);
        if (wikiSearchRes.ok) {
            const wikiData = await wikiSearchRes.json();
            if (wikiData && wikiData.pages && wikiData.pages[0]) {
                const pageId = wikiData.pages[0].id;
                const wikiSummaryUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${pageId}`;
                const summaryRes = await fetch(wikiSummaryUrl);
                if (summaryRes.ok) {
                    const summary = await summaryRes.json();
                    return `Wikipedia: ${summary.extract}`;
                }
            }
        }
    } catch (e) {
        console.log('Wiki failed:', e);
    }
    
    return null;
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

console.log("✅ Enhanced AI Voice Assistant - 22 Academic Q&A + Full Features");

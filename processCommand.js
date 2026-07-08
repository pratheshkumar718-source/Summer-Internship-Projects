// Replace your existing startListening and processCommand with this live version

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition;

if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.lang = 'en-US';
    recognition.interimResults = false;

    recognition.onresult = async (event) => {
        const transcript = event.results[0][0].transcript;
        
        // Update UI to processing state
        visualizer.classList.remove('active');
        commandLabel.textContent = 'Processing...';
        commandText.className = 'command-text processing';
        systemStatus.textContent = 'Thinking...';
        commandText.textContent = `"${transcript}"`;

        // Send to Python Backend
        try {
            const response = await fetch('http://127.0.0.1:8000/api/command', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text_input: transcript })
            });
            
            const data = await response.json();
            
            // 1. Play the Voice Response for the Blind User immediately
            if (data.audio_data) {
                const audio = new Audio(data.audio_data);
                audio.play();
            }

            // 2. Execute the triggered system action
            executeCommand(data.action_to_execute !== "None" ? data.action_to_execute : data.spoken_response);

        } catch (error) {
            console.error("Backend error:", error);
            stopListening();
        }
    };

    recognition.onerror = () => stopListening();
    recognition.onend = () => { if (isListening) stopListening(); };
}

function startListening() {
    if (!recognition) {
        alert("Speech Recognition not supported in this browser.");
        return;
    }
    isListening = true;
    micBtn.classList.add('listening');
    micBtn.innerHTML = '⏹️';
    micPulse.style.backgroundColor = 'rgba(255, 51, 51, 0.2)';
    visualizer.classList.add('active');
    commandLabel.textContent = 'Listening...';
    commandText.textContent = 'Speak now...';
    commandText.className = 'command-text listening';
    systemStatus.textContent = 'Listening';
    
    recognition.start();
}

function stopListening() {
    isListening = false;
    try { recognition.stop(); } catch(e) {}
    micBtn.classList.remove('listening');
    micBtn.innerHTML = '🎤';
    micPulse.style.backgroundColor = 'rgba(0, 240, 255, 0.2)';
    visualizer.classList.remove('active');
    commandLabel.textContent = 'Tap Mic to Speak';
    systemStatus.textContent = 'System Ready';
}
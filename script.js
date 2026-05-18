class FishingAssistant {
    constructor() {
        this.recognition = null;
        this.isListening = false;
        this.currentLang = 'en';
        this.translations = {
            en: {
                weather: "காலநிலை",
                tides: "அலைகள்",
                tips: "உதவிகள்",
                bestTime: "சிறந்த நேரம்",
                listening: "Listening...",
                start: "Start Listening",
                stop: "Stop"
            },
            ta: {
                weather: "Weather",
                tides: "Tides",
                tips: "Tips",
                bestTime: "Best Time",
                listening: "கேட்கிறேன்...",
                start: "கேட்கத் தொடங்கு",
                stop: "நிறுத்து"
            }
        };

        this.init();
    }

    init() {
        this.initSpeechRecognition();
        this.bindEvents();
        this.updateLanguage();
        this.speak("Welcome to Fishing Assistant! Tap microphone to start.");
    }

    initSpeechRecognition() {
        if ('webkitSpeechRecognition' in window) {
            this.recognition = new webkitSpeechRecognition();
            this.recognition.continuous = true;
            this.recognition.interimResults = false;
            this.recognition.lang = this.currentLang === 'en' ? 'en-US' : 'ta-IN';

            this.recognition.onstart = () => {
                this.isListening = true;
                this.showListening(true);
            };

            this.recognition.onresult = (event) => {
                const command = event.results[event.results.length - 1][0].transcript.toLowerCase();
                this.processCommand(command);
            };

            this.recognition.onend = () => {
                this.isListening = false;
                this.showListening(false);
            };

            this.recognition.onerror = (event) => {
                console.error('Speech recognition error:', event.error);
                this.showResponse("Speech recognition error. Please try again.", 'error');
                this.showListening(false);
            };
        } else {
            alert('Speech recognition not supported in this browser.');
        }
    }

    bindEvents() {
        // Language toggle
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.currentLang = e.target.dataset.lang;
                this.updateLanguage();
                document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.recognition.lang = this.currentLang === 'en' ? 'en-US' : 'ta-IN';
            });
        });

        // Voice buttons
        document.getElementById('startBtn').addEventListener('click', () => this.startListening());
        document.getElementById('stopBtn').addEventListener('click', () => this.stopListening());

        // Quick commands
        document.querySelectorAll('.cmd-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const command = e.target.dataset.command;
                this.processCommand(command);
            });
        });
    }

    startListening() {
        if (this.recognition) {
            this.recognition.start();
            document.getElementById('startBtn').style.display = 'none';
            document.getElementById('stopBtn').style.display = 'inline-block';
        }
    }

    stopListening() {
        if (this.recognition) {
            this.recognition.stop();
            document.getElementById('startBtn').style.display = 'inline-block';
            document.getElementById('stopBtn').style.display = 'none';
        }
    }

    showListening(show) {
        const indicator = document.getElementById('listeningIndicator');
        const startBtn = document.getElementById('startBtn');
        const stopBtn = document.getElementById('stopBtn');
        
        if (show) {
            indicator.style.display = 'flex';
            startBtn.style.display = 'none';
            stopBtn.style.display = 'inline-block';
        } else {
            indicator.style.display = 'none';
            startBtn.style.display = 'inline-block';
            stopBtn.style.display = 'none';
        }
    }

    processCommand(command) {
        console.log('Command:', command);
        let response = '';

        // English commands
        if (command.includes('weather') || command.includes('காலநிலை')) {
            response = this.getWeatherResponse();
        } 
        else if (command.includes('tide') || command.includes('அலைகள்')) {
            response = this.getTideResponse();
        }
        else if (command.includes('tip') || command.includes('உதவி') || command.includes('advice')) {
            response = this.getFishingTips();
        }
        else if (command.includes('best time') || command.includes('சிறந்த நேரம்')) {
            response = this.getBestTimeResponse();
        }
        else if (command.includes('hello') || command.includes('வணக்கம்')) {
            response = this.currentLang === 'en' ? 
                "Hello fisherman! How can I help you today?" : 
                "வணக்கம் மீன் பிடிக்கும் நண்பா! என்ன உதவி செய்யலாம்?";
        }
        else {
            response = this.currentLang === 'en' ? 
                "I didn't understand. Try saying 'weather', 'tides', 'tips', or 'best time'." :
                "புரியவில்லை. 'காலநிலை', 'அலைகள்', 'உதவிகள்', அல்லது 'சிறந்த நேரம்' என்று சொல்லுங்கள்.";
        }

        this.showResponse(response);
        this.speak(response);
        this.updateCards(command);
    }

    getWeatherResponse() {
        const weatherData = {
            en: "🌤️ Current weather: 28°C, partly cloudy. Perfect for fishing! Winds at 10km/h from Northeast.",
            ta: "🌤️ தற்போதைய காலநிலை: 28°C, பகுதியாக மேகமூட்டம். மீன் பிடிக்க சரியான நேரம்! வடகிழக்கு நிலவேற்பட்ட காற்று 10கி.மீ/மணி."
        };
        return weatherData[this.currentLang];
    }

    getTideResponse() {
        const tideData = {
            en: "🌊 High tide: 6:30 AM & 6:45 PM\nLow tide: 12:15 PM & 12:30 AM\nBest fishing during incoming tide!",
            ta: "🌊 உயர் அலை: அதிகாலை 6:30 & மாலை 6:45\nகுறைந்த அலை: மதியம் 12:15 & நள்ளிரவு 12:30\nஅலைகள் வரும்போது மீன் பிடிக்க சிறந்தது!"
        };
        return tideData[this.currentLang];
    }

    getFishingTips() {
        const tips = {
            en: "💡 Tips:\n1. Fish early morning or evening\n2. Use live bait\n3. Check moon phases\n4. Fish near structures",
            ta: "💡 உதவிகள்:\n1. அதிகாலை/மாலை மீன் பிடி\n2. உயிருள்ள பேட் பயன்படுத்தவும்\n3. நிலா நிலைகளை சரிபார்க்கவும்\n4. கட்டமைப்புகளுக்கு அருகில் பிடிக்கவும்"
        };
        return tips[this.currentLang];
    }

    getBestTimeResponse() {
        const bestTime = {
            en: "⏰ Best time TODAY:\n6:00 AM - 8:00 AM\n5:00 PM - 7:00 PM\nMoon phase: Waxing Crescent",
            ta: "⏰ இன்று சிறந்த நேரம்:\n6:00 - 8:00 அதிகாலை\n5:00 - 7:00 மாலை\nநிலா நிலை: வளரும் நிலவு"
        };
        return bestTime[this.currentLang];
    }

    updateCards(command) {
        if (command.includes('weather')) {
            document.getElementById('weatherInfo').textContent = this.getWeatherResponse();
        } else if (command.includes('tide')) {
            document.getElementById('tideInfo').textContent = this.getTideResponse();
        }
    }

    showResponse(text, type = 'success') {
        const responseBox = document.getElementById('responseBox');
        const responseText = document.getElementById('responseText');
        responseText.textContent = text;
        responseBox.style.display = 'block';
        
        setTimeout(() => {
            responseBox.style.display = 'none';
        }, 5000);
    }

    updateLanguage() {
        // Update UI elements based on language
        document.querySelector('header p').textContent = 
            this.currentLang === 'en' ? 'மீன் பிடி உதவி - Voice Enabled' : 'Voice-Enabled Fishing Assistant';
    }

    speak(text) {
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = this.currentLang === 'en' ? 'en-US' : 'ta-IN';
            utterance.rate = 0.9;
            speechSynthesis.speak(utterance);
        }
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new FishingAssistant();
});

// PWA Install Prompt
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
    deferredPrompt = e;
});
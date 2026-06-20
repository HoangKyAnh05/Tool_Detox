// ==========================================================================
// AuraMind Breathing Guide & Web Audio Synthesizer
// ==========================================================================

let breathingInterval = null;
let isBreathingActive = false;
let breathingPhaseIndex = 0; // 0: Inhale, 1: Hold, 2: Exhale
let breathingTimer = 4; // 4 seconds per phase

// Web Audio API context and nodes
let audioCtx = null;
let carrierOsc = null; // Solfeggio 528Hz healing tone
let droneOsc = null; // Soothing low frequency base drone (110Hz)
let gainNode = null;
let filterNode = null;

const PHASES = [
    { name: "Hít vào", cssScale: "1.5", color: "rgba(13, 148, 136, 0.6)", soundVolume: 0.15 },
    { name: "Nín thở", cssScale: "1.5", color: "rgba(13, 148, 136, 0.8)", soundVolume: 0.15 },
    { name: "Thở ra", cssScale: "1.0", color: "rgba(13, 148, 136, 0.2)", soundVolume: 0.01 }
];

document.addEventListener("DOMContentLoaded", () => {
    initBreathingGuide();
});

function initBreathingGuide() {
    const startBtn = document.getElementById("btn-breathing-start");
    
    if (!startBtn) return;
    
    startBtn.addEventListener("click", () => {
        if (isBreathingActive) {
            stopBreathingSession();
        } else {
            startBreathingSession();
        }
    });
}

function startBreathingSession() {
    isBreathingActive = true;
    breathingPhaseIndex = 0;
    breathingTimer = 4;
    
    const startBtn = document.getElementById("btn-breathing-start");
    const circle = document.getElementById("breathing-circle");
    const phaseText = document.getElementById("breathing-phase");
    
    startBtn.innerHTML = '<i data-lucide="square"></i> Dừng bài tập';
    if (window.lucide) window.lucide.createIcons();
    
    // Initialize Web Audio API on user interaction
    const soundEnabled = document.getElementById("breathing-sound-toggle").checked;
    if (soundEnabled) {
        initAudioSynth();
    }
    
    // Set initial visual state
    runBreathingCycle();
    
    breathingInterval = setInterval(() => {
        breathingTimer--;
        
        if (breathingTimer <= 0) {
            // Transition to next phase
            breathingPhaseIndex = (breathingPhaseIndex + 1) % 3;
            breathingTimer = 4;
            runBreathingCycle();
        } else {
            phaseText.innerText = `${PHASES[breathingPhaseIndex].name} (${breathingTimer}s)`;
        }
    }, 1000);
    
    showNotification("Đã bắt đầu bài tập thở Hộp 4-4-4.", "info");
}

function stopBreathingSession() {
    isBreathingActive = false;
    clearInterval(breathingInterval);
    
    const startBtn = document.getElementById("btn-breathing-start");
    const circle = document.getElementById("breathing-circle");
    const phaseText = document.getElementById("breathing-phase");
    
    startBtn.innerHTML = '<i data-lucide="play"></i> Bắt đầu tập thở';
    if (window.lucide) window.lucide.createIcons();
    
    circle.style.transform = "scale(1.0)";
    circle.style.boxShadow = "0 0 25px rgba(13, 148, 136, 0.4)";
    phaseText.innerText = "Chuẩn bị";
    
    stopAudioSynth();
    
    // Gain XP on successful completion of a session (at least one full cycle)
    if (typeof gainXP === "function") {
        gainXP(50);
        
        // Mark daily challenge checked
        const challengeChk = document.getElementById("chk-chal-2");
        const challengeLbl = document.getElementById("lbl-chal-2");
        if (challengeChk && !challengeChk.checked) {
            challengeChk.checked = true;
            challengeLbl.style.textDecoration = "line-through";
            gainXP(100);
            showNotification("Nhiệm vụ hoàn thành: Tập thở chánh niệm! (+100 XP)", "success");
        }
    }
    
    showNotification("Đã hoàn thành bài tập thở.", "success");
}

function runBreathingCycle() {
    const circle = document.getElementById("breathing-circle");
    const phaseText = document.getElementById("breathing-phase");
    const glow = document.querySelector(".breathing-circle-glow");
    
    const currentPhase = PHASES[breathingPhaseIndex];
    
    phaseText.innerText = `${currentPhase.name} (${breathingTimer}s)`;
    circle.style.transform = `scale(${currentPhase.cssScale})`;
    circle.style.boxShadow = `0 0 35px ${currentPhase.color}`;
    
    if (glow) {
        glow.style.transform = `scale(${parseFloat(currentPhase.cssScale) * 1.2})`;
    }
    
    // Sync sound frequency gain
    const soundEnabled = document.getElementById("breathing-sound-toggle").checked;
    if (soundEnabled && audioCtx && gainNode) {
        // Smoothly ramp volume to prevent click sounds
        const now = audioCtx.currentTime;
        gainNode.gain.cancelScheduledValues(now);
        gainNode.gain.setValueAtTime(gainNode.gain.value, now);
        gainNode.gain.linearRampToValueAtTime(currentPhase.soundVolume, now + 1.0);
        
        // Modulate filter frequency based on breathing phase
        if (filterNode) {
            const targetFreq = breathingPhaseIndex === 0 ? 800 : (breathingPhaseIndex === 1 ? 1200 : 400);
            filterNode.frequency.cancelScheduledValues(now);
            filterNode.frequency.linearRampToValueAtTime(targetFreq, now + 3.0);
        }
    }
}

// --- Web Audio API Synth Engine ---
function initAudioSynth() {
    try {
        window.AudioContext = window.AudioContext || window.webkitAudioContext;
        audioCtx = new AudioContext();
        
        // 1. Create a Low-pass filter node to soften the synth waves
        filterNode = audioCtx.createBiquadFilter();
        filterNode.type = 'lowpass';
        filterNode.frequency.setValueAtTime(600, audioCtx.currentTime);
        filterNode.Q.setValueAtTime(1.5, audioCtx.currentTime);
        
        // 2. Create master volume node
        gainNode = audioCtx.createGain();
        gainNode.gain.setValueAtTime(0.001, audioCtx.currentTime);
        
        // 3. Create carrier oscillator (528Hz Solfeggio Healing frequency - Sine wave)
        carrierOsc = audioCtx.createOscillator();
        carrierOsc.type = 'sine';
        carrierOsc.frequency.setValueAtTime(528, audioCtx.currentTime); // Solfeggio 528Hz
        
        // 4. Create secondary sub-drone oscillator (110Hz - Triangle wave for warm low-end)
        droneOsc = audioCtx.createOscillator();
        droneOsc.type = 'triangle';
        droneOsc.frequency.setValueAtTime(110, audioCtx.currentTime); // A2 base drone
        
        // Connect routing: Oscillators -> Filter -> Master Gain -> Audio output
        carrierOsc.connect(filterNode);
        droneOsc.connect(filterNode);
        
        filterNode.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        // Start playing osc
        carrierOsc.start();
        droneOsc.start();
    } catch (e) {
        console.error("Web Audio API is not supported in this browser", e);
    }
}

function stopAudioSynth() {
    if (carrierOsc) {
        try {
            carrierOsc.stop();
            droneOsc.stop();
        } catch (e) {}
        carrierOsc = null;
        droneOsc = null;
    }
    if (audioCtx) {
        audioCtx.close();
        audioCtx = null;
    }
}

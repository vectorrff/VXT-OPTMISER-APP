// --- Initial Boot Sequence (Animated Splash) ---
window.addEventListener('load', () => {
    const splash = document.getElementById('splash-screen');
    const mainUI = document.querySelector('.container.main-ui');

    setTimeout(() => {
        splash.style.opacity = '0';
        splash.style.transition = 'opacity 0.5s ease-out';
        
        // Ensure main UI is showing before hiding splash completely
        setTimeout(() => {
            splash.style.display = 'none';
            mainUI.style.display = 'block';
            logOutput("> [OK] System Core Initialized_");
        }, 500); 
    }, 2500); // Wait 2.5s before transitioning to Main UI
});

// --- Constants & Globals ---
let optimizeInterval;
const log = document.getElementById('log-output');

// Simple log function with "repairing" feel
function logOutput(message) {
    const time = new Date().toLocaleTimeString();
    log.innerHTML += `<br>[${time}] ${message}_`;
    log.scrollTop = log.scrollHeight; // Keep log scrolled down
}

// --- Dynamic/Animated Indicator Updates ---
function updateIndicators() {
    // RAM is highly variable and unstable before optimization
    const ram = Math.floor(Math.random() * 50) + 40; // 40-90% range
    // GPU is relatively stable
    const gpu = Math.floor(Math.random() * 20) + 20; // 20-40% range
    
    const ramFill = document.getElementById('ram-fill');
    ramFill.style.width = ram + '%';
    document.getElementById('ram-text').innerText = ram + '%';
    
    // Animate RAM gauge color dynamically based on usage
    if (ram > 75) {
        ramFill.style.background = '#ff0000'; // Pure red
        document.querySelector('.animated-gauge.ram-critical').classList.add('ram-critical-warn');
    } else {
        ramFill.style.background = '#aa4444'; // Muted red
        document.querySelector('.animated-gauge.ram-critical').classList.remove('ram-critical-warn');
    }

    const gpuFill = document.getElementById('gpu-fill');
    gpuFill.style.width = gpu + '%';
    document.getElementById('gpu-text').innerText = gpu + '%';
}

setInterval(updateIndicators, 2000); // Read indicators every 2 seconds

// --- Optimization Protocol Logic (As specified) ---
function startOptimize() {
    // 1. Abort any previous operations
    stopOptimize();

    const duration = parseInt(document.getElementById('pc-spec').value);
    const stepTime = duration / 100;
    let progress = 0;

    // 2. Adjust Button States
    document.getElementById('start-btn').disabled = true;
    document.getElementById('stop-btn').disabled = false;
    logOutput("> [ENGAGE] Deep_Repair Protocol Initiated...");

    // 3. Initiate Optimization Cycle
    optimizeInterval = setInterval(() => {
        progress++;
        document.getElementById('progress-bar').style.width = progress + '%';
        document.getElementById('progress-bar').innerText = progress + '%';

        // Animated Milestones during optimization
        if (progress === 10) logOutput("> Establishing secure emulator link...");
        if (progress === 30) logOutput("> PURGING junk files from core cache...");
        if (progress === 60) logOutput("> OPTIMIZING FPS rendering paths...");
        if (progress === 80) logOutput("> APPLING stability patches to system memory...");
        
        if (progress >= 100) {
            clearInterval(optimizeInterval);
            logOutput("> [COMPLETE] System Core_100% Repaired & Optimized!");
            resetButtons();
            
            // Temporary stability boost simulation
            document.getElementById('ram-fill').style.background = '#88ff88'; // Briefly green
            setTimeout(updateIndicators, 3000); // Back to standard dynamics after 3s
        }
    }, stepTime);
}

function stopOptimize() {
    if (optimizeInterval) {
        clearInterval(optimizeInterval);
        logOutput("> [ABORTED] Deep_Repair Protocol halted by USER_.");
        resetButtons();
    }
}

function resetButtons() {
    document.getElementById('start-btn').disabled = false;
    document.getElementById('stop-btn').disabled = true;
    document.getElementById('progress-bar').style.width = '0%';
    document.getElementById('progress-bar').innerText = '0%';
}
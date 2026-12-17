const app = document.getElementById('app');
const splash = document.getElementById('splash-screen');
const bootStatus = document.getElementById('boot-status');
let optimiseInterval = null;
let cpuHistory = [];
let memoryHistory = [];

function randomBetween(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function boot() {
    const stages = ['INITIALISING CORE', 'LOADING TELEMETRY', 'CHECKING SERVICES', 'SYSTEM READY'];
    stages.forEach((stage, index) => {
        setTimeout(() => { bootStatus.textContent = stage; }, 450 * (index + 1));
    });
    setTimeout(() => {
        splash.classList.add('done');
        app.hidden = false;
        initialiseApp();
    }, 2250);
}

function initialiseApp() {
    seedHistory();
    updateSystemDetails();
    updateTelemetry();
    setInterval(updateTelemetry, 2500);
    bindNavigation();
    bindControls();
    loadHistory();
}

function seedHistory() {
    for (let i = 0; i < 24; i++) {
        cpuHistory.push(randomBetween(18, 42));
        memoryHistory.push(randomBetween(54, 68));
    }
}

function setWidth(id, value) {
    const element = document.getElementById(id);
    if (element) element.style.width = value + '%';
}

function updateTelemetry() {
    const cpu = randomBetween(18, 38);
    const ram = randomBetween(57, 68);
    const gpu = randomBetween(28, 44);
    const storage = randomBetween(70, 74);

    document.getElementById('cpu-text').textContent = cpu + '%';
    document.getElementById('ram-text').textContent = ram + '%';
    document.getElementById('gpu-text').textContent = gpu + '%';
    document.getElementById('storage-text').textContent = storage + '%';
    document.getElementById('cpu-large').textContent = cpu + '%';
    document.getElementById('memory-large').textContent = ram + '%';

    setWidth('ram-fill', ram);
    setWidth('gpu-fill', gpu);
    setWidth('storage-fill', storage);

    cpuHistory.push(cpu);
    memoryHistory.push(ram);
    cpuHistory = cpuHistory.slice(-24);
    memoryHistory = memoryHistory.slice(-24);
    renderBars('cpu-bars', cpuHistory.slice(-16));
    renderChart('cpu-chart', cpuHistory);
    renderChart('memory-chart', memoryHistory);
    document.getElementById('last-sync').textContent = 'just now';
}

function renderBars(id, values) {
    const container = document.getElementById(id);
    container.innerHTML = values.map(value => `<span style="height:${value}%"></span>`).join('');
}

function renderChart(id, values) {
    const container = document.getElementById(id);
    container.innerHTML = values.map(value => `<span style="height:${Math.max(8, value)}%"></span>`).join('');
}

function updateSystemDetails() {
    const nav = navigator;
    const connection = nav.connection || nav.mozConnection || nav.webkitConnection;
    document.getElementById('platform-detail').textContent = nav.platform || 'Unknown';
    document.getElementById('cores-detail').textContent = nav.hardwareConcurrency ? nav.hardwareConcurrency + ' logical cores' : 'Unavailable';
    document.getElementById('memory-detail').textContent = nav.deviceMemory ? nav.deviceMemory + ' GB device estimate' : 'Browser estimate';
    document.getElementById('connection-detail').textContent = connection ? (connection.effectiveType || 'online').toUpperCase() : (nav.onLine ? 'ONLINE' : 'OFFLINE');
    document.getElementById('diag-network').textContent = nav.onLine ? 'Connected' : 'Offline';
}

function bindNavigation() {
    document.querySelectorAll('.nav-item').forEach(button => {
        button.addEventListener('click', () => {
            document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
            document.querySelectorAll('.view').forEach(view => view.classList.remove('active'));
            button.classList.add('active');
            const name = button.dataset.view;
            document.getElementById(name + '-view').classList.add('active');
            const label = name.toUpperCase();
            document.getElementById('view-label').textContent = label;
            document.getElementById('page-title').textContent = name === 'overview' ? 'System Overview' : name.charAt(0).toUpperCase() + name.slice(1);
        });
    });
}

function bindControls() {
    document.getElementById('start-btn').addEventListener('click', startOptimisation);
    document.getElementById('clear-log-btn').addEventListener('click', clearLog);
    document.getElementById('select-all-btn').addEventListener('click', selectAllActions);
    document.getElementById('run-diagnostics-btn').addEventListener('click', runDiagnostics);
    document.getElementById('export-btn').addEventListener('click', exportReport);
    document.getElementById('settings-btn').addEventListener('click', () => showToast('Settings are ready for your next system profile'));
    document.getElementById('notifications-btn').addEventListener('click', () => showToast('No critical alerts'));
}

function logOutput(message, type = '') {
    const log = document.getElementById('log-output');
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const row = document.createElement('div');
    if (type) row.className = type;
    row.innerHTML = `<time>${time}</time><span>${message}</span>`;
    log.appendChild(row);
    log.scrollTop = log.scrollHeight;
}

function clearLog() {
    document.getElementById('log-output').innerHTML = '';
    showToast('Activity log cleared');
}

function selectAllActions() {
    const checks = [...document.querySelectorAll('.action-check')];
    const shouldSelect = checks.some(check => !check.checked);
    checks.forEach(check => { check.checked = shouldSelect; });
    document.getElementById('select-all-btn').textContent = shouldSelect ? 'Clear all' : 'Select all';
}

function startOptimisation() {
    if (optimiseInterval) return;
    const selected = [...document.querySelectorAll('.action-check')].filter(check => check.checked).length;
    if (!selected) {
        showToast('Select at least one optimisation action');
        return;
    }

    const button = document.getElementById('start-btn');
    button.disabled = true;
    button.innerHTML = '<span class="play-icon">◌</span> Optimising...';
    document.getElementById('system-status').textContent = 'WORKING';

    let progress = 0;
    logOutput('VXT optimisation protocol started', 'warning');

    optimiseInterval = setInterval(() => {
        progress += 2;
        document.getElementById('progress-fill').style.width = progress + '%';
        document.getElementById('progress-percent').textContent = progress + '%';

        if (progress === 18) logOutput('Temporary files scan in progress');
        if (progress === 38) logOutput('Startup process footprint analysed');
        if (progress === 58) logOutput('Memory resources recalibrated');
        if (progress === 78) logOutput('Graphics resources refreshed');

        if (progress >= 100) {
            clearInterval(optimiseInterval);
            optimiseInterval = null;
            completeOptimisation(selected);
        }
    }, 100);
}

function completeOptimisation(selectedCount) {
    logOutput('Optimisation completed successfully', 'success');
    document.getElementById('progress-label').textContent = 'Optimisation complete';
    document.getElementById('health-score').textContent = '98';
    document.getElementById('health-ring').style.setProperty('--score', '98');
    document.getElementById('issue-count').textContent = '0 issues';
    document.getElementById('system-status').textContent = 'OPTIMAL';

    const button = document.getElementById('start-btn');
    button.disabled = false;
    button.innerHTML = '<span class="play-icon">▶</span> Optimise Again';

    const record = {
        date: new Date().toISOString(),
        actions: selectedCount,
        recovered: randomBetween(6, 18) * 0.1
    };
    const history = JSON.parse(localStorage.getItem('vxt-history') || '[]');
    history.unshift(record);
    localStorage.setItem('vxt-history', JSON.stringify(history.slice(0, 20)));
    loadHistory();
    showToast('Optimisation complete — system health improved');
}

function loadHistory() {
    const history = JSON.parse(localStorage.getItem('vxt-history') || '[]');
    const container = document.getElementById('history-list');
    if (!history.length) return;

    container.innerHTML = history.map(item => {
        const date = new Date(item.date);
        return `<article class="history-row"><span class="action-symbol red">✓</span><div><strong>System optimisation</strong><small>${date.toLocaleDateString()} at ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</small></div><span>${item.actions} actions</span><span class="history-status">Completed</span></article>`;
    }).join('');
}

function runDiagnostics() {
    const button = document.getElementById('run-diagnostics-btn');
    button.disabled = true;
    button.textContent = 'Running...';
    const states = ['Checking browser...', 'Checking memory...', 'Checking network...'];
    states.forEach((state, index) => setTimeout(() => logOutput(state), index * 450));
    setTimeout(() => {
        button.disabled = false;
        button.textContent = 'Run again';
        document.getElementById('diag-browser').textContent = 'Passed';
        document.getElementById('diag-memory').textContent = 'Normal';
        document.getElementById('diag-network').textContent = navigator.onLine ? 'Connected' : 'Offline';
        showToast('Diagnostics completed');
    }, 1500);
}

function exportReport() {
    const history = JSON.parse(localStorage.getItem('vxt-history') || '[]');
    const report = {
        application: 'VXT Optimiser',
        generatedAt: new Date().toISOString(),
        platform: navigator.platform,
        logicalCores: navigator.hardwareConcurrency || null,
        optimisationHistory: history
    };
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'vxt-optimiser-report.json';
    link.click();
    URL.revokeObjectURL(url);
    showToast('Report exported');
}

function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove('show'), 2600);
}

boot();

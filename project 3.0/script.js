// ===== DOM Elements =====
const uploadSection = document.getElementById('upload-section');
const previewSection = document.getElementById('preview-section');
const analysisSection = document.getElementById('analysis-section');
const resultsSection = document.getElementById('results-section');

const uploadZone = document.getElementById('upload-zone');
const fileInput = document.getElementById('file-input');
const previewContainer = document.getElementById('preview-container');
const fileName = document.getElementById('file-name');
const fileSize = document.getElementById('file-size');
const removeBtn = document.getElementById('remove-btn');
const analyzeBtn = document.getElementById('analyze-btn');
const resetBtn = document.getElementById('reset-btn');

const analysisTitle = document.getElementById('analysis-title');
const progressFill = document.getElementById('progress-fill');

const verdictBadge = document.getElementById('verdict-badge');
const verdictIcon = document.getElementById('verdict-icon');
const verdictText = document.getElementById('verdict-text');
const confidenceText = document.getElementById('confidence-text');
const confidenceFill = document.getElementById('confidence-fill');
const resultPreview = document.getElementById('result-preview');
const resultDetails = document.getElementById('result-details');

// ===== State =====
let currentFile = null;
let currentFileType = null;
let previewUrl = null;

// ===== Analysis Steps =====
const analysisSteps = [
    'Extracting media features...',
    'Analyzing patterns and artifacts...',
    'Running AI detection model...',
    'Generating authenticity report...'
];

// ===== Event Listeners =====

// Click to upload
uploadZone.addEventListener('click', () => {
    fileInput.click();
});

// File input change
fileInput.addEventListener('change', (e) => {
    handleFileSelect(e.target.files[0]);
});

// Drag and drop
uploadZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadZone.classList.add('drag-over');
});

uploadZone.addEventListener('dragleave', (e) => {
    e.preventDefault();
    uploadZone.classList.remove('drag-over');
});

uploadZone.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadZone.classList.remove('drag-over');
    handleFileSelect(e.dataTransfer.files[0]);
});

// Remove file
removeBtn.addEventListener('click', resetAll);

// Analyze button
analyzeBtn.addEventListener('click', startAnalysis);

// Reset button
resetBtn.addEventListener('click', resetAll);

// ===== Functions =====

function handleFileSelect(file) {
    if (!file) return;

    const type = file.type.split('/')[0];
    if (!['image', 'video', 'audio'].includes(type)) {
        showNotification('Please select an image, video, or audio file', 'error');
        return;
    }

    currentFile = file;
    currentFileType = type;
    previewUrl = URL.createObjectURL(file);

    showPreview();
}

function showPreview() {
    // Clear previous preview
    previewContainer.innerHTML = '';

    // Create preview element based on file type
    let previewElement;

    if (currentFileType === 'image') {
        previewElement = document.createElement('img');
        previewElement.src = previewUrl;
        previewElement.alt = 'Preview';
    } else if (currentFileType === 'video') {
        previewElement = document.createElement('video');
        previewElement.src = previewUrl;
        previewElement.controls = true;
    } else if (currentFileType === 'audio') {
        previewElement = document.createElement('audio');
        previewElement.src = previewUrl;
        previewElement.controls = true;
    }

    previewContainer.appendChild(previewElement);

    // Update file info
    fileName.textContent = currentFile.name;
    fileSize.textContent = formatFileSize(currentFile.size);

    // Show preview section
    uploadSection.classList.add('hidden');
    previewSection.classList.remove('hidden');
}

function formatFileSize(bytes) {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

async function startAnalysis() {
    // Show analysis section
    previewSection.classList.add('hidden');
    analysisSection.classList.remove('hidden');

    // Update title based on file type
    analysisTitle.textContent = `Analyzing your ${currentFileType}...`;

    // Reset steps
    const steps = document.querySelectorAll('.analysis-step');
    steps.forEach(step => {
        step.classList.remove('active', 'completed');
        step.querySelector('.step-icon').textContent = '○';
    });
    progressFill.style.width = '0%';

    // Animate through steps
    for (let i = 0; i < analysisSteps.length; i++) {
        const step = steps[i];

        // Mark current step as active
        step.classList.add('active');
        step.querySelector('.step-icon').textContent = '◉';

        // Update progress
        progressFill.style.width = `${((i + 1) / analysisSteps.length) * 100}%`;

        // Wait for step duration
        await sleep(1000);

        // Mark as completed
        step.classList.remove('active');
        step.classList.add('completed');
        step.querySelector('.step-icon').textContent = '✓';
    }

    // Small delay before showing results
    await sleep(500);

    showResults();
}

function showResults() {
    // Generate simulated result
    const isFake = Math.random() > 0.5;
    const confidence = Math.floor(Math.random() * 20) + 78; // 78-97%

    // Hide analysis, show results
    analysisSection.classList.add('hidden');
    resultsSection.classList.remove('hidden');

    // Update verdict
    verdictBadge.className = 'verdict-badge ' + (isFake ? 'fake' : 'real');
    verdictIcon.textContent = isFake ? '⚠️' : '✅';
    verdictText.textContent = isFake ? 'Likely Fake' : 'Authentic';

    // Update confidence circle
    confidenceText.textContent = confidence + '%';
    confidenceFill.className = 'confidence-fill ' + (isFake ? 'fake' : 'real');

    // Animate confidence circle (circumference = 2 * PI * 60 ≈ 377)
    const circumference = 2 * Math.PI * 60;
    const offset = circumference * (1 - confidence / 100);
    setTimeout(() => {
        confidenceFill.style.strokeDashoffset = offset;
    }, 100);

    // Show file preview
    resultPreview.innerHTML = '';
    let previewElement;

    if (currentFileType === 'image') {
        previewElement = document.createElement('img');
        previewElement.src = previewUrl;
        previewElement.alt = 'Analyzed file';
    } else if (currentFileType === 'video') {
        previewElement = document.createElement('video');
        previewElement.src = previewUrl;
        previewElement.controls = true;
    } else if (currentFileType === 'audio') {
        previewElement = document.createElement('audio');
        previewElement.src = previewUrl;
        previewElement.controls = true;
    }
    resultPreview.appendChild(previewElement);

    // Generate details
    const details = {
        'File Type': currentFileType.charAt(0).toUpperCase() + currentFileType.slice(1),
        'File Name': currentFile.name,
        'File Size': formatFileSize(currentFile.size),
        'Analysis Method': 'Deep Neural Network v3.2',
        'Artifacts Detected': isFake ? 'Yes - Multiple inconsistencies found' : 'None detected',
        'Manipulation Type': isFake ? getRandomManipulation() : 'N/A',
        'Processing Time': (Math.random() * 2 + 3).toFixed(1) + ' seconds'
    };

    resultDetails.innerHTML = '';
    for (const [label, value] of Object.entries(details)) {
        const row = document.createElement('div');
        row.className = 'detail-row';
        row.innerHTML = `
            <span class="detail-label">${label}</span>
            <span class="detail-value">${value}</span>
        `;
        resultDetails.appendChild(row);
    }
}

function getRandomManipulation() {
    const types = [
        'Face Swap (GAN-based)',
        'Voice Cloning',
        'Lip Sync Manipulation',
        'Full Synthesis',
        'Audio Splice',
        'Expression Transfer'
    ];
    return types[Math.floor(Math.random() * types.length)];
}

function resetAll() {
    // Clear state
    currentFile = null;
    currentFileType = null;
    if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
        previewUrl = null;
    }

    // Reset file input
    fileInput.value = '';

    // Reset confidence circle
    confidenceFill.style.strokeDashoffset = 377;

    // Hide all sections except upload
    previewSection.classList.add('hidden');
    analysisSection.classList.add('hidden');
    resultsSection.classList.add('hidden');
    uploadSection.classList.remove('hidden');
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function showNotification(message, type = 'info') {
    // Simple alert for now - you can enhance this with custom notifications
    alert(message);
}

// ===== Initialize =====
console.log('🛡️ DeepFake Detector initialized');

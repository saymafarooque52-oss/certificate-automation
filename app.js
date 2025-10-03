// Application State
let currentUser = null;
let currentSection = 'overview';
let currentStep = 1;
let participants = [];
let selectedTemplate = 1;
let certificateData = {
    eventName: '',
    eventDate: '',
    organizer: '',
    template: 1
};

// Mock Data
const mockData = {
    users: [
        {
            id: 1,
            name: "Event Manager",
            email: "manager@eventeye.com",
            role: "admin"
        }
    ],
    events: [
        {
            id: 1,
            name: "Tech Innovation Summit 2024",
            date: "2024-10-15",
            organizer: "EventEye Technologies",
            participants: 250,
            certificates_generated: 245,
            certificates_sent: 240,
            delivery_success: 238
        },
        {
            id: 2,
            name: "Digital Marketing Masterclass",
            date: "2024-09-28",
            organizer: "Marketing Pro Academy",
            participants: 150,
            certificates_generated: 150,
            certificates_sent: 150,
            delivery_success: 147
        },
        {
            id: 3,
            name: "AI & Machine Learning Workshop",
            date: "2024-11-05",
            organizer: "Tech Innovators Guild",
            participants: 180,
            certificates_generated: 175,
            certificates_sent: 170,
            delivery_success: 168
        }
    ],
    participants: [
        {
            id: 1,
            name: "John Smith",
            email: "john.smith@email.com",
            phone: "+1-555-0123",
            event_id: 1,
            certificate_status: "delivered",
            qr_code: "QR001",
            delivered_at: "2024-10-16T10:30:00Z"
        },
        {
            id: 2,
            name: "Sarah Johnson",
            email: "sarah.j@email.com",
            phone: "+1-555-0124",
            event_id: 1,
            certificate_status: "pending",
            qr_code: "QR002"
        },
        {
            id: 3,
            name: "Mike Chen",
            email: "mike.chen@email.com",
            phone: "+1-555-0125",
            event_id: 2,
            certificate_status: "bounced",
            qr_code: "QR003"
        },
        {
            id: 4,
            name: "Emily Davis",
            email: "emily.davis@email.com",
            phone: "+1-555-0126",
            event_id: 2,
            certificate_status: "delivered",
            qr_code: "QR004",
            delivered_at: "2024-09-29T14:15:00Z"
        }
    ],
    ai_suggestions: [
        {
            type: "spelling",
            original: "Jhon Smith",
            suggested: "John Smith",
            confidence: 0.95
        },
        {
            type: "formatting",
            original: "mike chen",
            suggested: "Mike Chen",
            confidence: 0.90
        },
        {
            type: "grammar",
            original: "Certifcate of Completion",
            suggested: "Certificate of Completion",
            confidence: 0.98
        }
    ]
};

// Utility Functions
function showToast(message, type = 'info') {
    const toastContainer = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center;">
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()" style="background: none; border: none; color: inherit; cursor: pointer; padding: 0; margin-left: 12px;">×</button>
        </div>
    `;
    toastContainer.appendChild(toast);
    
    setTimeout(() => {
        if (toast.parentElement) {
            toast.remove();
        }
    }, 5000);
}

function showLoading(text = 'Processing...') {
    document.getElementById('loadingText').textContent = text;
    document.getElementById('loadingOverlay').classList.remove('hidden');
}

function hideLoading() {
    document.getElementById('loadingOverlay').classList.add('hidden');
}

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString();
}

function generateQRCode() {
    return 'QR' + Math.random().toString(36).substr(2, 6).toUpperCase();
}

// Authentication Functions
function initializeAuth() {
    const loginForm = document.getElementById('loginForm');
    const logoutBtn = document.getElementById('logoutBtn');
    
    loginForm.addEventListener('submit', handleLogin);
    logoutBtn.addEventListener('click', handleLogout);
    
    // Check if user is already logged in
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showDashboard();
    }
}

function handleLogin(event) {
    event.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    showLoading('Signing in...');
    
    // Mock authentication - accept any credentials
    setTimeout(() => {
        currentUser = mockData.users[0];
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        hideLoading();
        showDashboard();
        showToast('Successfully signed in!', 'success');
    }, 1000);
}

function handleLogout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    document.getElementById('loginPage').classList.remove('hidden');
    document.getElementById('dashboard').classList.add('hidden');
    showToast('Successfully signed out!', 'success');
}

function showDashboard() {
    document.getElementById('loginPage').classList.add('hidden');
    document.getElementById('dashboard').classList.remove('hidden');
}

// Navigation Functions
function initializeNavigation() {
    const menuItems = document.querySelectorAll('.menu-item');
    const actionBtns = document.querySelectorAll('.action-btn');
    
    menuItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const section = item.dataset.section;
            if (section) {
                navigateToSection(section);
            }
        });
    });
    
    actionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const section = btn.dataset.section;
            if (section) {
                navigateToSection(section);
            }
        });
    });
}

function navigateToSection(sectionName) {
    // Update active menu item
    document.querySelectorAll('.menu-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`[data-section="${sectionName}"]`).classList.add('active');
    
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show target section
    document.getElementById(`${sectionName}Section`).classList.add('active');
    
    // Update page title
    const titles = {
        overview: 'Dashboard Overview',
        generate: 'Generate Certificates',
        distribute: 'Bulk Distribution',
        tracking: 'Certificate Tracking',
        verification: 'QR Verification',
        settings: 'Settings'
    };
    
    const subtitles = {
        overview: 'Manage your certificate automation',
        generate: 'Create personalized certificates',
        distribute: 'Send certificates in bulk',
        tracking: 'Monitor certificate delivery',
        verification: 'Verify certificate authenticity',
        settings: 'Configure your preferences'
    };
    
    document.getElementById('pageTitle').textContent = titles[sectionName];
    document.getElementById('pageSubtitle').textContent = subtitles[sectionName];
    
    currentSection = sectionName;
    
    // Initialize section-specific functionality
    if (sectionName === 'tracking') {
        loadTrackingData();
    } else if (sectionName === 'generate') {
        resetGenerationForm();
    }
}

// Certificate Generation Functions
function initializeCertificateGeneration() {
    const nextBtns = document.querySelectorAll('.next-step');
    const prevBtns = document.querySelectorAll('.prev-step');
    const addParticipantBtn = document.getElementById('addParticipant');
    const generateBtn = document.getElementById('generateCertificates');
    const printBtn = document.getElementById('printCertificate');
    const participantNameInput = document.getElementById('participantName');
    const csvFileInput = document.getElementById('csvFile');
    const uploadZone = document.querySelector('.upload-zone');
    
    // Step navigation
    nextBtns.forEach(btn => {
        btn.addEventListener('click', () => nextStep());
    });
    
    prevBtns.forEach(btn => {
        btn.addEventListener('click', () => prevStep());
    });
    
    // Participant management
    addParticipantBtn.addEventListener('click', addParticipant);
    participantNameInput.addEventListener('input', checkSpelling);
    
    // File upload
    csvFileInput.addEventListener('change', handleCSVUpload);
    uploadZone.addEventListener('click', () => csvFileInput.click());
    uploadZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadZone.style.borderColor = '#3b82f6';
    });
    uploadZone.addEventListener('dragleave', () => {
        uploadZone.style.borderColor = '';
    });
    uploadZone.addEventListener('drop', handleFileDrop);
    
    // Template selection
    document.querySelectorAll('.template-card').forEach(card => {
        card.addEventListener('click', () => selectTemplate(card.dataset.template));
    });
    
    // Participant entry options
    document.querySelectorAll('.option-card').forEach(card => {
        card.addEventListener('click', () => selectParticipantOption(card.dataset.option));
    });
    
    // Generation actions
    generateBtn.addEventListener('click', generateCertificates);
    printBtn.addEventListener('click', printCertificate);
    
    // Form inputs with proper event handling
    document.getElementById('eventName').addEventListener('input', updateCertificateData);
    document.getElementById('eventDate').addEventListener('change', updateCertificateData);
    document.getElementById('organizer').addEventListener('input', updateCertificateData);
}

function updateCertificateData() {
    certificateData.eventName = document.getElementById('eventName').value.trim();
    certificateData.eventDate = document.getElementById('eventDate').value;
    certificateData.organizer = document.getElementById('organizer').value.trim();
    
    if (currentStep === 4) {
        generatePreview();
    }
}

function nextStep() {
    if (currentStep < 4) {
        if (validateCurrentStep()) {
            currentStep++;
            updateStepDisplay();
            if (currentStep === 4) {
                generatePreview();
            }
        }
    }
}

function prevStep() {
    if (currentStep > 1) {
        currentStep--;
        updateStepDisplay();
    }
}

function updateStepDisplay() {
    // Update step indicators
    document.querySelectorAll('.step').forEach((step, index) => {
        step.classList.toggle('active', index + 1 === currentStep);
    });
    
    // Update form steps
    document.querySelectorAll('.form-step').forEach((step, index) => {
        step.classList.toggle('active', index + 1 === currentStep);
    });
}

function validateCurrentStep() {
    switch (currentStep) {
        case 1:
            const eventName = document.getElementById('eventName').value.trim();
            const eventDate = document.getElementById('eventDate').value;
            const organizer = document.getElementById('organizer').value.trim();
            
            if (!eventName) {
                showToast('Please enter event name', 'error');
                document.getElementById('eventName').focus();
                return false;
            }
            
            if (!eventDate) {
                showToast('Please select event date', 'error');
                document.getElementById('eventDate').focus();
                return false;
            }
            
            if (!organizer) {
                showToast('Please enter organizer name', 'error');
                document.getElementById('organizer').focus();
                return false;
            }
            
            // Update certificate data
            certificateData.eventName = eventName;
            certificateData.eventDate = eventDate;
            certificateData.organizer = organizer;
            
            return true;
            
        case 2:
            if (participants.length === 0) {
                showToast('Please add at least one participant', 'error');
                return false;
            }
            return true;
            
        case 3:
            return true;
            
        default:
            return true;
    }
}

function addParticipant() {
    const nameInput = document.getElementById('participantName');
    const emailInput = document.getElementById('participantEmail');
    const phoneInput = document.getElementById('participantPhone');
    
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();
    
    if (!name) {
        showToast('Please enter participant name', 'error');
        nameInput.focus();
        return;
    }
    
    if (!email) {
        showToast('Please enter participant email', 'error');
        emailInput.focus();
        return;
    }
    
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showToast('Please enter a valid email address', 'error');
        emailInput.focus();
        return;
    }
    
    const participant = {
        id: Date.now(),
        name,
        email,
        phone,
        qr_code: generateQRCode()
    };
    
    participants.push(participant);
    
    // Clear form
    nameInput.value = '';
    emailInput.value = '';
    phoneInput.value = '';
    
    updateParticipantsList();
    showToast('Participant added successfully', 'success');
    
    // Focus back to name input for easy addition of more participants
    nameInput.focus();
}

function updateParticipantsList() {
    const container = document.getElementById('participantsList');
    
    if (participants.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--color-text-secondary); padding: 20px;">No participants added yet</p>';
        return;
    }
    
    container.innerHTML = participants.map(participant => `
        <div class="participant-item">
            <div class="participant-info">
                <div class="participant-name">${participant.name}</div>
                <div class="participant-email">${participant.email}</div>
            </div>
            <button class="remove-participant" onclick="removeParticipant(${participant.id})">×</button>
        </div>
    `).join('');
}

function removeParticipant(id) {
    participants = participants.filter(p => p.id !== id);
    updateParticipantsList();
    showToast('Participant removed', 'info');
}

function checkSpelling(event) {
    const input = event.target;
    const value = input.value.trim();
    const suggestionsContainer = input.parentElement.querySelector('.ai-suggestions');
    
    // Clear previous suggestions
    suggestionsContainer.innerHTML = '';
    
    if (value.length < 3) return;
    
    // Mock AI spell checking
    const suggestion = mockData.ai_suggestions.find(s => 
        s.original.toLowerCase().includes(value.toLowerCase()) || 
        value.toLowerCase().includes(s.original.toLowerCase())
    );
    
    if (suggestion && value.toLowerCase() !== suggestion.suggested.toLowerCase()) {
        const suggestionEl = document.createElement('div');
        suggestionEl.className = 'suggestion';
        suggestionEl.innerHTML = `
            <span>Did you mean "${suggestion.suggested}"?</span>
            <button onclick="applySuggestion('${input.id}', '${suggestion.suggested}')">Apply</button>
        `;
        suggestionsContainer.appendChild(suggestionEl);
    }
}

function applySuggestion(inputId, suggestion) {
    document.getElementById(inputId).value = suggestion;
    document.getElementById(inputId).parentElement.querySelector('.ai-suggestions').innerHTML = '';
    showToast('Suggestion applied', 'success');
}

function selectTemplate(templateId) {
    selectedTemplate = parseInt(templateId);
    certificateData.template = selectedTemplate;
    
    document.querySelectorAll('.template-card').forEach(card => {
        card.classList.remove('active');
    });
    document.querySelector(`[data-template="${templateId}"]`).classList.add('active');
    
    showToast('Template selected', 'success');
    
    if (currentStep === 4) {
        generatePreview();
    }
}

function selectParticipantOption(option) {
    document.querySelectorAll('.option-card').forEach(card => {
        card.classList.remove('active');
    });
    document.querySelector(`[data-option="${option}"]`).classList.add('active');
    
    document.querySelectorAll('.participant-entry').forEach(entry => {
        entry.classList.remove('active');
    });
    
    if (option === 'manual') {
        document.getElementById('manualEntry').classList.add('active');
    } else {
        document.getElementById('uploadEntry').classList.add('active');
    }
}

function handleCSVUpload(event) {
    const file = event.target.files[0];
    if (file) {
        // Mock CSV processing
        showLoading('Processing CSV file...');
        setTimeout(() => {
            // Add sample participants
            const sampleParticipants = [
                { name: 'Alice Johnson', email: 'alice@example.com', phone: '+1-555-0001' },
                { name: 'Bob Wilson', email: 'bob@example.com', phone: '+1-555-0002' },
                { name: 'Carol Brown', email: 'carol@example.com', phone: '+1-555-0003' }
            ];
            
            sampleParticipants.forEach(p => {
                participants.push({
                    id: Date.now() + Math.random(),
                    name: p.name,
                    email: p.email,
                    phone: p.phone,
                    qr_code: generateQRCode()
                });
            });
            
            updateParticipantsList();
            hideLoading();
            showToast(`Added ${sampleParticipants.length} participants from CSV`, 'success');
        }, 1500);
    }
}

function handleFileDrop(event) {
    event.preventDefault();
    const files = event.dataTransfer.files;
    if (files.length > 0) {
        document.getElementById('csvFile').files = files;
        handleCSVUpload({ target: { files } });
    }
}

function generatePreview() {
    const canvas = document.getElementById('certificateCanvas');
    const ctx = canvas.getContext('2d');
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Get template styles
    const templates = {
        1: { bg: '#1e3a8a', text: '#ffffff', accent: '#3b82f6' },
        2: { bg: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', text: '#ffffff', accent: '#764ba2' },
        3: { bg: '#ffffff', text: '#1a202c', accent: '#d4af37' }
    };
    
    const template = templates[selectedTemplate];
    
    // Draw background
    if (selectedTemplate === 1) {
        ctx.fillStyle = template.bg;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    } else if (selectedTemplate === 2) {
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        gradient.addColorStop(0, '#667eea');
        gradient.addColorStop(1, '#764ba2');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    } else {
        ctx.fillStyle = template.bg;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = template.accent;
        ctx.lineWidth = 8;
        ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);
    }
    
    // Draw text
    ctx.fillStyle = template.text;
    ctx.textAlign = 'center';
    
    // Title
    ctx.font = 'bold 48px Arial';
    ctx.fillText('Certificate of Completion', canvas.width / 2, 120);
    
    // Event name
    ctx.font = 'bold 36px Arial';
    ctx.fillText(certificateData.eventName || 'Sample Event', canvas.width / 2, 220);
    
    // Participant (placeholder)
    ctx.font = '24px Arial';
    ctx.fillText('This is to certify that', canvas.width / 2, 280);
    
    ctx.font = 'bold 32px Arial';
    ctx.fillText(participants.length > 0 ? participants[0].name : 'Participant Name', canvas.width / 2, 320);
    
    ctx.font = '24px Arial';
    ctx.fillText('has successfully completed', canvas.width / 2, 360);
    
    // Date and organizer
    ctx.font = '20px Arial';
    const eventDate = certificateData.eventDate ? new Date(certificateData.eventDate).toLocaleDateString() : 'Event Date';
    ctx.fillText(`Date: ${eventDate}`, canvas.width / 2 - 150, 450);
    ctx.fillText(`Organizer: ${certificateData.organizer || 'Event Organizer'}`, canvas.width / 2 + 150, 450);
    
    // QR Code placeholder
    if (document.getElementById('includeQR').checked) {
        ctx.fillStyle = template.text;
        ctx.font = '12px Arial';
        ctx.fillText('QR Code', 100, 520);
        ctx.strokeRect(50, 480, 100, 100);
    }
}

function generateCertificates() {
    if (participants.length === 0) {
        showToast('No participants to generate certificates for', 'error');
        return;
    }
    
    showLoading('Generating certificates...');
    
    setTimeout(() => {
        const autoSend = document.getElementById('autoSend').checked;
        
        participants.forEach(participant => {
            // Mock certificate generation
            participant.certificate_generated = true;
            participant.certificate_status = autoSend ? 'pending' : 'ready';
        });
        
        hideLoading();
        showToast(`Generated ${participants.length} certificates successfully!`, 'success');
        
        if (autoSend) {
            showToast('Certificates queued for automatic distribution', 'info');
        }
        
        // Reset form after generation
        setTimeout(() => {
            resetGenerationForm();
            navigateToSection('tracking');
        }, 2000);
    }, 2000);
}

function printCertificate() {
    if (participants.length === 0) {
        showToast('No participant selected for printing', 'error');
        return;
    }
    
    // Create print window with certificate
    const printWindow = window.open('', '_blank');
    const canvas = document.getElementById('certificateCanvas');
    
    printWindow.document.write(`
        <html>
            <head>
                <title>Certificate - ${participants[0].name}</title>
                <style>
                    body { margin: 0; display: flex; justify-content: center; align-items: center; min-height: 100vh; }
                    img { max-width: 100%; height: auto; }
                </style>
            </head>
            <body>
                <img src="${canvas.toDataURL()}" alt="Certificate">
            </body>
        </html>
    `);
    
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
}

function resetGenerationForm() {
    currentStep = 1;
    participants = [];
    certificateData = {
        eventName: '',
        eventDate: '',
        organizer: '',
        template: 1
    };
    
    // Clear form inputs
    document.getElementById('eventName').value = '';
    document.getElementById('eventDate').value = '';
    document.getElementById('organizer').value = '';
    document.getElementById('participantName').value = '';
    document.getElementById('participantEmail').value = '';
    document.getElementById('participantPhone').value = '';
    
    updateStepDisplay();
    updateParticipantsList();
    selectTemplate(1);
    selectParticipantOption('manual');
}

// Distribution Functions
function initializeDistribution() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const startEmailBtn = document.getElementById('startBulkEmail');
    const startWhatsAppBtn = document.getElementById('startBulkWhatsApp');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => switchDistributionTab(btn.dataset.tab));
    });
    
    startEmailBtn.addEventListener('click', () => startBulkDistribution('email'));
    startWhatsAppBtn.addEventListener('click', () => startBulkDistribution('whatsapp'));
}

function switchDistributionTab(tab) {
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-tab="${tab}"]`).classList.add('active');
    
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(`${tab}Tab`).classList.add('active');
}

function startBulkDistribution(type) {
    // Mock participants for distribution
    const distributionList = participants.length > 0 ? participants : mockData.participants;
    
    if (distributionList.length === 0) {
        showToast('No participants found for distribution', 'error');
        return;
    }
    
    const progressContainer = document.getElementById('progressContainer');
    const resultsContainer = document.getElementById('distributionResults');
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    const progressPercentage = document.getElementById('progressPercentage');
    
    progressContainer.classList.remove('hidden');
    resultsContainer.classList.add('hidden');
    
    let sent = 0;
    let failed = 0;
    const total = distributionList.length;
    
    const interval = setInterval(() => {
        sent++;
        
        // Random chance of failure (10%)
        if (Math.random() < 0.1) {
            failed++;
        }
        
        const progress = (sent / total) * 100;
        progressFill.style.width = `${progress}%`;
        progressText.textContent = `${sent} of ${total} sent`;
        progressPercentage.textContent = `${Math.round(progress)}%`;
        
        if (sent >= total) {
            clearInterval(interval);
            
            // Show results
            setTimeout(() => {
                progressContainer.classList.add('hidden');
                resultsContainer.classList.remove('hidden');
                
                document.getElementById('sentCount').textContent = sent - failed;
                document.getElementById('failedCount').textContent = failed;
                
                showToast(`Bulk ${type} distribution completed!`, 'success');
            }, 1000);
        }
    }, 200);
    
    showToast(`Starting ${type} distribution...`, 'info');
}

// Tracking Functions
function loadTrackingData() {
    const tableBody = document.getElementById('trackingTableBody');
    const searchInput = document.getElementById('searchParticipant');
    const statusFilter = document.getElementById('statusFilter');
    
    function renderTable(data = mockData.participants) {
        const filteredData = data.filter(participant => {
            const searchTerm = searchInput.value.toLowerCase();
            const statusValue = statusFilter.value;
            
            const matchesSearch = participant.name.toLowerCase().includes(searchTerm) ||
                                participant.email.toLowerCase().includes(searchTerm);
            const matchesStatus = !statusValue || participant.certificate_status === statusValue;
            
            return matchesSearch && matchesStatus;
        });
        
        tableBody.innerHTML = filteredData.map(participant => {
            const event = mockData.events.find(e => e.id === participant.event_id);
            const statusClass = participant.certificate_status === 'delivered' ? 'success' :
                              participant.certificate_status === 'pending' ? 'warning' : 'error';
            
            return `
                <tr>
                    <td>${participant.name}</td>
                    <td>${event ? event.name : 'Unknown Event'}</td>
                    <td>${participant.email}</td>
                    <td><span class="status status--${statusClass}">${participant.certificate_status}</span></td>
                    <td>${participant.delivered_at ? formatDate(participant.delivered_at) : '-'}</td>
                    <td>
                        <a href="#" class="action-link" onclick="resendCertificate(${participant.id})">Resend</a>
                        <a href="#" class="action-link" onclick="downloadCertificate(${participant.id})">Download</a>
                    </td>
                </tr>
            `;
        }).join('');
        
        if (filteredData.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align: center; color: var(--color-text-secondary); padding: 40px;">
                        No certificates found matching your criteria
                    </td>
                </tr>
            `;
        }
    }
    
    searchInput.addEventListener('input', () => renderTable());
    statusFilter.addEventListener('change', () => renderTable());
    
    renderTable();
}

function resendCertificate(participantId) {
    showLoading('Resending certificate...');
    
    setTimeout(() => {
        hideLoading();
        showToast('Certificate resent successfully!', 'success');
    }, 1000);
}

function downloadCertificate(participantId) {
    const participant = mockData.participants.find(p => p.id === participantId);
    if (participant) {
        showToast(`Downloading certificate for ${participant.name}...`, 'info');
        
        // Mock download
        setTimeout(() => {
            showToast('Certificate downloaded!', 'success');
        }, 1000);
    }
}

// Verification Functions
function initializeVerification() {
    const verifyBtn = document.getElementById('verifyBtn');
    const qrInput = document.getElementById('qrCode');
    const sampleCodes = document.querySelectorAll('.sample-code');
    
    verifyBtn.addEventListener('click', verifyCertificate);
    qrInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            verifyCertificate();
        }
    });
    
    sampleCodes.forEach(code => {
        code.addEventListener('click', () => {
            const qrCode = code.textContent.split(' - ')[0];
            qrInput.value = qrCode;
            verifyCertificate();
        });
    });
}

function verifyCertificate() {
    const qrCode = document.getElementById('qrCode').value.trim();
    const resultContainer = document.getElementById('verificationResult');
    
    if (!qrCode) {
        showToast('Please enter a QR code', 'error');
        return;
    }
    
    showLoading('Verifying certificate...');
    
    setTimeout(() => {
        const participant = mockData.participants.find(p => p.qr_code === qrCode);
        
        if (participant) {
            const event = mockData.events.find(e => e.id === participant.event_id);
            
            document.getElementById('verifiedName').textContent = participant.name;
            document.getElementById('verifiedEvent').textContent = event ? event.name : 'Unknown Event';
            document.getElementById('verifiedDate').textContent = event ? formatDate(event.date) : '-';
            document.getElementById('verifiedStatus').textContent = 'Authentic';
            
            resultContainer.classList.remove('hidden');
            hideLoading();
            showToast('Certificate verified successfully!', 'success');
        } else {
            hideLoading();
            resultContainer.classList.add('hidden');
            showToast('Invalid QR code - Certificate not found', 'error');
        }
    }, 1000);
}

// Initialization
document.addEventListener('DOMContentLoaded', function() {
    initializeAuth();
    initializeNavigation();
    initializeCertificateGeneration();
    initializeDistribution();
    initializeVerification();
    
    // Add sample codes click functionality
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('sample-code')) {
            const qrCode = e.target.textContent.split(' - ')[0];
            document.getElementById('qrCode').value = qrCode;
        }
    });
    
    // Initialize default view
    if (currentUser) {
        showDashboard();
    }
    
    console.log('EventEye Certificate Automation System Loaded');
    console.log('Use any credentials to login for demo');
});
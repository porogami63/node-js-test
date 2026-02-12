// File upload handling
document.getElementById('uploadForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const fileInput = document.getElementById('fileInput');
    const file = fileInput.files[0];
    const messageDiv = document.getElementById('uploadMessage');
    
    if (!file) {
        showMessage('Please select a file', 'error');
        return;
    }
    
    // Create FormData
    const formData = new FormData();
    formData.append('file', file);
    
    try {
        const response = await fetch('/upload', {
            method: 'POST',
            body: formData
        });
        
        const result = await response.json();
        
        if (result.success) {
            showMessage(`File "${result.originalFilename}" uploaded successfully!`, 'success');
            fileInput.value = ''; // Clear input
            loadUploadedFiles(); // Refresh file list
        } else {
            showMessage(`Error: ${result.error}`, 'error');
        }
    } catch (error) {
        showMessage(`Upload failed: ${error.message}`, 'error');
    }
});

// Show message
function showMessage(text, type) {
    const messageDiv = document.getElementById('uploadMessage');
    messageDiv.textContent = text;
    messageDiv.className = `message ${type}`;
    
    setTimeout(() => {
        messageDiv.className = 'message';
    }, 5000);
}

// Load uploaded files
async function loadUploadedFiles() {
    const filesListDiv = document.getElementById('filesList');
    
    try {
        const response = await fetch('/uploads');
        const result = await response.json();
        
        if (result.files && result.files.length > 0) {
            filesListDiv.innerHTML = result.files.map(filename => `
                <div class="file-item">
                    <a href="/uploads/${filename}" target="_blank">${filename}</a>
                </div>
            `).join('');
        } else {
            filesListDiv.innerHTML = '<div class="empty-message">No files uploaded yet</div>';
        }
    } catch (error) {
        filesListDiv.innerHTML = '<div class="empty-message">Error loading files</div>';
    }
}

// Refresh button
document.getElementById('refreshBtn').addEventListener('click', loadUploadedFiles);

// Load files on page load
loadUploadedFiles();

// Console log for testing
console.log('File server client-side script loaded successfully!');

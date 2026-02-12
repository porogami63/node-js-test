const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');
const querystring = require('querystring');

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');
const UPLOAD_DIR = path.join(__dirname, 'uploads');

// Ensure uploads directory exists
if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

// Allowed file types for upload (security measure)
const ALLOWED_FILE_TYPES = [
    'image/jpeg',
    'image/png',
    'image/gif',
    'image/webp',
    'text/plain',
    'application/pdf',
    'text/css',
    'text/javascript',
    'application/javascript'
];

// MIME types mapping
const mimeTypes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.webp': 'image/webp',
    '.ico': 'image/x-icon',
    '.pdf': 'application/pdf',
    '.txt': 'text/plain',
    '.xml': 'application/xml'
};

// Get MIME type based on file extension
function getMimeType(filePath) {
    const ext = path.extname(filePath).toLowerCase();
    return mimeTypes[ext] || 'application/octet-stream';
}

// Serve static files
function serveStaticFile(filePath, res) {
    const fullPath = path.join(PUBLIC_DIR, filePath);
    
    // Security: Prevent directory traversal
    if (!fullPath.startsWith(PUBLIC_DIR)) {
        res.writeHead(403, { 'Content-Type': 'text/plain' });
        res.end('Forbidden');
        return;
    }

    fs.readFile(fullPath, (err, data) => {
        if (err) {
            if (err.code === 'ENOENT') {
                res.writeHead(404, { 'Content-Type': 'text/html' });
                res.end('<h1>404 - File Not Found</h1>');
            } else {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Internal Server Error');
            }
            return;
        }

        const mimeType = getMimeType(fullPath);
        res.writeHead(200, { 'Content-Type': mimeType });
        res.end(data);
    });
}

// Handle file upload
function handleFileUpload(req, res) {
    let body = '';
    let boundary = '';
    
    // Get boundary from Content-Type header
    const contentType = req.headers['content-type'];
    if (!contentType || !contentType.includes('multipart/form-data')) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Invalid content type' }));
        return;
    }

    boundary = contentType.split('boundary=')[1];
    
    req.on('data', (chunk) => {
        body += chunk.toString('binary');
    });

    req.on('end', () => {
        try {
            const parts = body.split('--' + boundary);
            
            for (let i = 0; i < parts.length; i++) {
                const part = parts[i];
                
                if (part.includes('Content-Disposition')) {
                    const filenameMatch = part.match(/filename="([^"]+)"/);
                    const contentTypeMatch = part.match(/Content-Type:\s*([^\r\n]+)/);
                    
                    if (filenameMatch) {
                        const filename = filenameMatch[1];
                        const fileContentType = contentTypeMatch ? contentTypeMatch[1].trim() : '';
                        
                        // Validate file type
                        if (!ALLOWED_FILE_TYPES.includes(fileContentType)) {
                            res.writeHead(400, { 'Content-Type': 'application/json' });
                            res.end(JSON.stringify({ 
                                error: 'File type not allowed',
                                allowedTypes: ALLOWED_FILE_TYPES
                            }));
                            return;
                        }

                        // Extract file data (between headers and boundary)
                        const fileDataStart = part.indexOf('\r\n\r\n') + 4;
                        const fileDataEnd = part.lastIndexOf('\r\n');
                        const fileData = part.substring(fileDataStart, fileDataEnd);
                        
                        // Generate unique filename to prevent overwrites
                        const timestamp = Date.now();
                        const safeFilename = filename.replace(/[^a-zA-Z0-9.-]/g, '_');
                        const uniqueFilename = `${timestamp}_${safeFilename}`;
                        const uploadPath = path.join(UPLOAD_DIR, uniqueFilename);
                        
                        // Write file
                        fs.writeFile(uploadPath, fileData, 'binary', (err) => {
                            if (err) {
                                res.writeHead(500, { 'Content-Type': 'application/json' });
                                res.end(JSON.stringify({ error: 'Failed to save file' }));
                                return;
                            }
                            
                            res.writeHead(200, { 'Content-Type': 'application/json' });
                            res.end(JSON.stringify({ 
                                success: true,
                                message: 'File uploaded successfully',
                                filename: uniqueFilename,
                                originalFilename: filename
                            }));
                        });
                        
                        return;
                    }
                }
            }
            
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'No file found in request' }));
            
        } catch (error) {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Error processing upload' }));
        }
    });

    req.on('error', (err) => {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Request error' }));
    });
}

// Get list of uploaded files
function getUploadedFiles(res) {
    fs.readdir(UPLOAD_DIR, (err, files) => {
        if (err) {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Failed to read upload directory' }));
            return;
        }
        
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ files: files }));
    });
}

// Main server request handler
const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;
    const method = req.method;

    // Enable CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }

    // Route handling
    if (pathname === '/') {
        serveStaticFile('index.html', res);
    } else if (pathname === '/upload' && method === 'POST') {
        handleFileUpload(req, res);
    } else if (pathname === '/uploads' && method === 'GET') {
        getUploadedFiles(res);
    } else if (pathname.startsWith('/uploads/')) {
        // Serve uploaded files
        const filename = pathname.replace('/uploads/', '');
        const filePath = path.join(UPLOAD_DIR, filename);
        
        // Security check
        if (!filePath.startsWith(UPLOAD_DIR)) {
            res.writeHead(403, { 'Content-Type': 'text/plain' });
            res.end('Forbidden');
            return;
        }

        fs.readFile(filePath, (err, data) => {
            if (err) {
                res.writeHead(404, { 'Content-Type': 'text/html' });
                res.end('<h1>404 - File Not Found</h1>');
                return;
            }

            const mimeType = getMimeType(filePath);
            res.writeHead(200, { 'Content-Type': mimeType });
            res.end(data);
        });
    } else {
        // Serve static files from public directory
        serveStaticFile(pathname, res);
    }
});

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`Public directory: ${PUBLIC_DIR}`);
    console.log(`Upload directory: ${UPLOAD_DIR}`);
});

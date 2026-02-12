# Node.js File Server - Project Summary

## Overview

This project implements a complete Node.js file server that serves static files and includes file upload functionality. The server is built using only Node.js built-in modules (`http`, `fs`, `path`, `url`), demonstrating core Node.js concepts without external dependencies.

## Key Features Implemented

### 1. Static File Serving
- Serves HTML, CSS, JavaScript, images, and other static files
- Dynamic MIME type detection based on file extensions
- Proper HTTP status codes (200, 404, 500)
- Security measures to prevent directory traversal attacks

### 2. File Upload Functionality (Challenge Task)
- **Multipart form data parsing**: Manual parsing of multipart/form-data requests
- **File type validation**: Only allows safe file types (images, text, PDF, CSS, JS)
- **Security features**:
  - Unique filename generation using timestamps
  - Filename sanitization
  - Path validation to prevent directory traversal
- **Error handling**: Comprehensive error handling with user-friendly messages
- **File management**: API endpoints to list and view uploaded files

### 3. User Interface
- Modern, responsive web interface
- File upload form with validation
- Display of uploaded files
- Test pages to verify file serving

## Code Structure

### server.js - Main Server File

The server implements:

1. **HTTP Server Creation**: Uses Node.js `http` module to create a server
2. **Route Handling**: 
   - `/` - Serves index.html
   - `/upload` (POST) - Handles file uploads
   - `/uploads` (GET) - Lists uploaded files
   - `/uploads/<filename>` (GET) - Serves uploaded files
   - Other paths - Serves static files from public directory

3. **Static File Serving Function**:
```javascript
function serveStaticFile(filePath, res) {
    // Reads file from public directory
    // Sets appropriate MIME type
    // Handles errors (404, 500)
    // Prevents directory traversal
}
```

4. **File Upload Handler**:
```javascript
function handleFileUpload(req, res) {
    // Parses multipart/form-data
    // Validates file type
    // Generates unique filename
    // Saves file to uploads directory
    // Returns JSON response
}
```

5. **MIME Type Detection**:
```javascript
const mimeTypes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'text/javascript',
    // ... more types
};
```

### Security Implementation

1. **File Type Validation**:
```javascript
const ALLOWED_FILE_TYPES = [
    'image/jpeg', 'image/png', 'image/gif', 'image/webp',
    'text/plain', 'application/pdf', 'text/css', 'text/javascript'
];
```

2. **Path Validation**:
```javascript
// Prevents directory traversal
if (!fullPath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('Forbidden');
    return;
}
```

3. **Filename Sanitization**:
```javascript
const safeFilename = filename.replace(/[^a-zA-Z0-9.-]/g, '_');
const uniqueFilename = `${timestamp}_${safeFilename}`;
```

## File Structure

```
node-file-server/
├── server.js              # Main server implementation
├── package.json           # Project configuration
├── .gitignore            # Git ignore rules
├── README.md             # Project documentation
├── DEPLOYMENT.md         # Deployment instructions
├── public/               # Static files directory
│   ├── index.html        # Main page with upload form
│   ├── style.css         # Stylesheet
│   ├── script.js         # Client-side JavaScript
│   └── test.html         # Test page
└── uploads/              # Uploaded files (created at runtime)
```

## Testing

### Local Testing

1. Start the server:
```bash
node server.js
```

2. Access the application:
   - Home: http://localhost:3000
   - Test page: http://localhost:3000/test.html

3. Test file serving:
   - Access CSS: http://localhost:3000/style.css
   - Access JS: http://localhost:3000/script.js

4. Test file upload:
   - Use the upload form on the home page
   - Upload an image or text file
   - Verify it appears in the uploaded files list

### Deployment Testing

1. Deploy to Render following DEPLOYMENT.md
2. Test all functionality on the live URL
3. Verify file uploads work correctly
4. Test static file serving

## Learning Outcomes Achieved

✅ **File Serving Concepts**: Understanding how web servers serve static files
✅ **Node.js HTTP Module**: Creating HTTP servers and handling requests
✅ **File System Operations**: Reading files, writing files, directory management
✅ **Content Type Handling**: Dynamic MIME type detection and setting
✅ **Security Practices**: Input validation, path sanitization, file type restrictions
✅ **Error Handling**: Proper error responses and user feedback
✅ **Deployment**: Deploying Node.js applications to cloud platforms

## Challenges and Solutions

### Challenge 1: Multipart Form Data Parsing
**Problem**: Parsing multipart/form-data without external libraries
**Solution**: Implemented manual parser that extracts boundary, headers, and file data from the request body

### Challenge 2: File Type Validation
**Problem**: Ensuring only safe file types are uploaded
**Solution**: Created allowed file types list and validate Content-Type header from multipart request

### Challenge 3: Security Concerns
**Problem**: Preventing directory traversal and unauthorized file access
**Solution**: Implemented path validation checks and filename sanitization

### Challenge 4: Unique Filename Generation
**Problem**: Preventing file overwrites when multiple users upload files with same name
**Solution**: Generate unique filenames using timestamps and sanitize original filenames

## Reflection

### What I Learned

1. **Node.js Core Modules**: Deep understanding of `http`, `fs`, `path`, and `url` modules
2. **HTTP Protocol**: How HTTP requests and responses work at a low level
3. **File Handling**: Reading, writing, and managing files in Node.js
4. **Security**: Importance of input validation and path sanitization
5. **Deployment**: Process of deploying Node.js applications to cloud platforms

### Challenges Faced

1. **Multipart Parsing**: Initially challenging to parse multipart/form-data correctly
2. **Error Handling**: Ensuring all error cases are handled gracefully
3. **Security**: Implementing proper security measures without overcomplicating

### How Challenges Were Overcome

1. **Research**: Studied multipart/form-data format specification
2. **Testing**: Extensive testing with different file types and edge cases
3. **Best Practices**: Followed Node.js security best practices and guidelines

## Future Enhancements

Potential improvements:
- File deletion functionality
- File size limits
- Image preview for uploaded images
- User authentication
- File organization (folders/categories)
- Download statistics

## Conclusion

This project successfully demonstrates file serving capabilities in Node.js and implements secure file upload functionality. The server is production-ready with proper error handling, security measures, and a user-friendly interface.

## GitHub Repository

[Your Repository URL Here]

## Live Deployment

[Your Render URL Here]

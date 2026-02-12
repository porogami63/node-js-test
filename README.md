# Node.js File Server

A simple and efficient Node.js file server that serves static files and supports file uploads. Built using only Node.js built-in modules (`http`, `fs`, `path`, `url`).

## Features

- ✅ **Static File Serving**: Serve HTML, CSS, JavaScript, images, and other static files
- ✅ **Dynamic Content Type Detection**: Automatically detects and sets appropriate MIME types
- ✅ **File Upload Functionality**: Upload files via HTML form with validation
- ✅ **Security Features**: 
  - File type validation
  - Directory traversal protection
  - Unique filename generation to prevent overwrites
- ✅ **Error Handling**: Comprehensive error handling for various scenarios
- ✅ **CORS Support**: Cross-origin resource sharing enabled

## Project Structure

```
node-file-server/
├── server.js          # Main server file
├── package.json       # Node.js project configuration
├── public/            # Static files directory
│   ├── index.html     # Main page
│   ├── style.css      # Stylesheet
│   ├── script.js      # Client-side JavaScript
│   └── test.html      # Test page
├── uploads/           # Uploaded files directory (created automatically)
└── README.md          # This file
```

## Installation

1. Clone the repository:
```bash
git clone <your-repository-url>
cd node-file-server
```

2. Install dependencies (if any):
```bash
npm install
```

Note: This project uses only Node.js built-in modules, so no external dependencies are required.

## Usage

### Running the Server

Start the server using:
```bash
node server.js
```

Or use npm:
```bash
npm start
```

The server will start on `http://localhost:3000` by default. You can change the port by setting the `PORT` environment variable:

```bash
PORT=8080 node server.js
```

### Accessing the Server

- **Home Page**: `http://localhost:3000/`
- **Test Page**: `http://localhost:3000/test.html`
- **Upload Endpoint**: `POST http://localhost:3000/upload`
- **List Uploads**: `GET http://localhost:3000/uploads`
- **View Uploaded File**: `GET http://localhost:3000/uploads/<filename>`

### File Upload

1. Navigate to the home page
2. Select a file using the file input
3. Click "Upload File"
4. The file will be saved in the `uploads/` directory with a unique timestamp prefix

### Allowed File Types

The server accepts the following file types:
- Images: JPEG, PNG, GIF, WebP
- Documents: PDF, TXT
- Code: CSS, JavaScript

## Deployment on Render

### Prerequisites

1. GitHub account
2. Render account (sign up at [render.com](https://render.com))

### Deployment Steps

1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Deploy on Render**:
   - Go to [Render Dashboard](https://dashboard.render.com)
   - Click "New" → "Web Service"
   - Connect your GitHub repository
   - Configure settings:
     - **Name**: node-file-server (or your preferred name)
     - **Environment**: Node
     - **Build Command**: (leave empty or `npm install` if needed)
     - **Start Command**: `node server.js`
     - **Instance Type**: Free
   - Click "Create Web Service"

3. **Environment Variables** (Optional):
   - Set `PORT` if you want a specific port (Render usually sets this automatically)

4. **Wait for Deployment**:
   - Render will automatically build and deploy your application
   - You'll receive a live URL once deployment is complete

### Updating and Redeploying

After making changes:

```bash
git add .
git commit -m "Updated file server features"
git push origin main
```

Render will automatically detect changes and redeploy the application.

## Challenge Task: File Upload Implementation

### Implementation Details

The file upload functionality has been implemented with the following features:

1. **Multipart Form Data Handling**: 
   - Parses multipart/form-data requests manually
   - Extracts file data and metadata from the request body

2. **File Type Validation**:
   - Validates file MIME types against an allowed list
   - Prevents unauthorized file types from being uploaded
   - Returns appropriate error messages for invalid files

3. **Security Measures**:
   - Unique filename generation using timestamps
   - Sanitizes filenames to prevent path traversal attacks
   - Validates file paths to prevent directory traversal

4. **Error Handling**:
   - Handles missing files, invalid types, and write errors
   - Returns JSON responses with appropriate status codes

5. **File Management**:
   - Automatically creates `uploads/` directory if it doesn't exist
   - Provides API endpoint to list uploaded files
   - Allows viewing/downloading uploaded files

### Code Snippets

**File Upload Handler** (`server.js`):
```javascript
function handleFileUpload(req, res) {
    // Parses multipart/form-data
    // Validates file type
    // Saves file with unique name
    // Returns success/error response
}
```

**File Type Validation**:
```javascript
const ALLOWED_FILE_TYPES = [
    'image/jpeg', 'image/png', 'image/gif', 'image/webp',
    'text/plain', 'application/pdf', 'text/css', 'text/javascript'
];
```

**Security Check**:
```javascript
// Prevent directory traversal
if (!filePath.startsWith(UPLOAD_DIR)) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('Forbidden');
    return;
}
```

## Technologies Used

- **Node.js**: Runtime environment
- **http**: Built-in HTTP server module
- **fs**: File system operations
- **path**: Path manipulation utilities
- **url**: URL parsing utilities

## Learning Outcomes

This project demonstrates:

1. **File Serving**: Understanding how to serve static files using Node.js
2. **HTTP Server**: Creating and configuring HTTP servers
3. **File System Operations**: Reading and writing files
4. **Request Handling**: Processing different HTTP methods and routes
5. **Security**: Implementing basic security measures
6. **Error Handling**: Proper error handling and user feedback
7. **Deployment**: Deploying Node.js applications to cloud platforms

## Reflection

### Challenges Faced

1. **Multipart Form Data Parsing**: Manually parsing multipart/form-data without external libraries required understanding the format and careful string manipulation.

2. **File Type Validation**: Ensuring proper MIME type detection and validation to prevent security issues.

3. **Path Security**: Preventing directory traversal attacks by validating file paths.

### How They Were Overcome

1. **Multipart Parsing**: Studied the multipart/form-data format and implemented a parser that extracts file data and metadata correctly.

2. **MIME Type Detection**: Used Content-Type headers from the multipart request and validated against an allowed list.

3. **Security**: Implemented path validation checks to ensure files are only accessed from allowed directories.

## License

ISC

## Author

[Your Name]

## GitHub Repository

[Your Repository URL]

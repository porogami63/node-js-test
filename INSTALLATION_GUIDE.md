# Node.js Installation Guide

## Installing Node.js on Windows

Node.js is required to run the file server. Follow these steps to install it:

### Method 1: Official Installer (Recommended)

1. **Download Node.js**:
   - Go to [https://nodejs.org/](https://nodejs.org/)
   - Download the **LTS (Long Term Support)** version for Windows
   - Choose the Windows Installer (.msi) for your system (64-bit recommended)

2. **Run the Installer**:
   - Double-click the downloaded `.msi` file
   - Follow the installation wizard
   - **Important**: Make sure to check "Add to PATH" option during installation
   - Accept the license agreement
   - Click "Install"
   - Wait for installation to complete

3. **Verify Installation**:
   - Open a **new** PowerShell or Command Prompt window (important: close and reopen)
   - Run:
     ```powershell
     node --version
     npm --version
     ```
   - You should see version numbers (e.g., `v20.10.0` and `10.2.3`)

### Method 2: Using Chocolatey (If you have Chocolatey installed)

```powershell
choco install nodejs
```

### Method 3: Using Winget (Windows Package Manager)

```powershell
winget install OpenJS.NodeJS.LTS
```

## After Installation

1. **Close and reopen your terminal** (PowerShell/Command Prompt)
   - This is important so the PATH environment variable is updated

2. **Navigate to your project**:
   ```powershell
   cd C:\Users\Gigabyte\node-file-server
   ```

3. **Start the server**:
   ```powershell
   node server.js
   ```

4. **Open your browser** and go to:
   ```
   http://localhost:3000
   ```

## Troubleshooting

### "node is not recognized" after installation

1. **Restart your terminal** - Close and reopen PowerShell/Command Prompt
2. **Check PATH**:
   ```powershell
   $env:PATH -split ';' | Select-String node
   ```
   If nothing appears, Node.js may not be in PATH

3. **Manual PATH addition** (if needed):
   - Open System Properties → Environment Variables
   - Add Node.js installation path (usually `C:\Program Files\nodejs\`) to PATH
   - Restart terminal

### Verify Node.js Installation Location

Node.js is typically installed at:
- `C:\Program Files\nodejs\` (64-bit)
- `C:\Program Files (x86)\nodejs\` (32-bit)

You can verify by checking if `node.exe` exists in these directories.

## What Gets Installed

- **Node.js**: JavaScript runtime
- **npm**: Node Package Manager (comes with Node.js)
- **npm global modules**: Usually installed in `%AppData%\npm`

## Next Steps

Once Node.js is installed:

1. ✅ Test the server: `node server.js`
2. ✅ Initialize Git (if not done): `git init`
3. ✅ Push to GitHub
4. ✅ Deploy to Render

## Alternative: Use Online IDE

If you prefer not to install Node.js locally, you can:
- Use [Replit](https://replit.com) - Online IDE with Node.js
- Use [CodeSandbox](https://codesandbox.io) - Online code editor
- Use [GitHub Codespaces](https://github.com/features/codespaces) - Cloud development environment

However, for deployment on Render, you'll still need to push your code to GitHub, which requires Git.

## Need Help?

- Node.js Documentation: https://nodejs.org/docs/
- Node.js Download: https://nodejs.org/en/download/
- Node.js Installation Guide: https://nodejs.org/en/download/package-manager/

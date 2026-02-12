# Deployment Guide for Render

## Step-by-Step Deployment Instructions

### 1. Initialize Git Repository

If Git is not already initialized:

```bash
git init
git add .
git commit -m "Initial commit: Node.js file server with upload functionality"
```

### 2. Create GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click the "+" icon in the top right corner
3. Select "New repository"
4. Name your repository (e.g., `node-file-server`)
5. Choose public or private
6. **Do NOT** initialize with README, .gitignore, or license (we already have these)
7. Click "Create repository"

### 3. Push to GitHub

```bash
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your actual GitHub username and repository name.

### 4. Deploy on Render

1. **Sign up/Login**: Go to [Render.com](https://render.com) and create an account or log in

2. **Create New Web Service**:
   - Click "New" button in the dashboard
   - Select "Web Service"

3. **Connect Repository**:
   - Click "Connect repository"
   - Authorize Render to access your GitHub account if prompted
   - Select your `node-file-server` repository

4. **Configure Settings**:
   - **Name**: `node-file-server` (or your preferred name)
   - **Environment**: `Node`
   - **Region**: Choose closest to you
   - **Branch**: `main` (or `master` if you're using master)
   - **Root Directory**: (leave empty)
   - **Build Command**: (leave empty - no build needed)
   - **Start Command**: `node server.js`
   - **Instance Type**: `Free`

5. **Advanced Settings** (Optional):
   - **Environment Variables**: 
     - `PORT`: Render sets this automatically, but you can add it if needed
   - **Health Check Path**: `/` (optional)

6. **Create Web Service**:
   - Click "Create Web Service"
   - Render will start building and deploying your application

### 5. Wait for Deployment

- Render will automatically:
  1. Clone your repository
  2. Install dependencies (if any)
  3. Start your server
  4. Provide a live URL

- The deployment typically takes 2-5 minutes
- You can watch the build logs in real-time

### 6. Access Your Live Server

Once deployed, you'll receive a URL like:
```
https://node-file-server.onrender.com
```

Open this URL in your browser to test your file server!

### 7. Updating Your Application

Whenever you make changes:

```bash
git add .
git commit -m "Description of changes"
git push origin main
```

Render will automatically detect the changes and redeploy your application.

## Troubleshooting

### Build Fails

- Check that `server.js` is in the root directory
- Verify `package.json` has the correct start script
- Check build logs in Render dashboard

### Server Not Starting

- Verify the start command is `node server.js`
- Check that PORT environment variable is being used correctly
- Review server logs in Render dashboard

### Files Not Uploading

- Ensure `uploads/` directory is in `.gitignore` (it should be)
- Check that the server has write permissions
- Verify file type restrictions

### Static Files Not Loading

- Ensure files are in the `public/` directory
- Check file paths in HTML (use relative paths)
- Verify MIME types are correctly set

## Environment Variables

Render automatically sets:
- `PORT`: The port your application should listen on

You can add custom environment variables in Render dashboard under "Environment" section.

## Free Tier Limitations

- Services spin down after 15 minutes of inactivity
- First request after spin-down may take 30-60 seconds
- 750 hours/month of free usage
- Limited to 512MB RAM

## Support

If you encounter issues:
1. Check Render documentation: https://render.com/docs
2. Review build and runtime logs in Render dashboard
3. Verify your code works locally first

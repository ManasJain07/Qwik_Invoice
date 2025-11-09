# Step-by-Step Setup Guide

Complete guide to set up and run the Invoice Generator application.

## Prerequisites

Before starting, ensure you have the following installed:

1. **Node.js** (v16 or higher)
   - Download from: https://nodejs.org/
   - Verify installation: Open terminal and run `node --version`

2. **MongoDB** (Choose one option)
   - **Option A: Local MongoDB**
     - Download from: https://www.mongodb.com/try/download/community
     - Install and start MongoDB service
   - **Option B: MongoDB Atlas (Cloud - Free)**
     - Sign up at: https://www.mongodb.com/cloud/atlas
     - Create a free cluster
     - Get your connection string

3. **Code Editor** (Optional but recommended)
   - VS Code: https://code.visualstudio.com/

---

## Step 1: Navigate to Project Directory

Open your terminal/command prompt and navigate to the project folder:

```bash
cd C:\Users\ASUS\Downloads\qwik-invoice-gen-main
```

---

## Step 2: Install Backend Dependencies

1. Navigate to the backend folder:
   ```bash
   cd backend
   ```

2. Install all required packages:
   ```bash
   npm install
   ```

3. Wait for installation to complete (this may take 1-2 minutes)

---

## Step 3: Configure Backend Environment

1. Create a `.env` file in the `backend` folder:
   ```bash
   # In the backend folder, create .env file
   ```

2. Add the following content to `.env`:

   **For Local MongoDB:**
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/invoice-generator
   NODE_ENV=development
   ```

   **For MongoDB Atlas (Cloud):**
   ```env
   PORT=5000
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/invoice-generator
   NODE_ENV=development
   ```
   *(Replace `username`, `password`, and `cluster` with your actual MongoDB Atlas credentials)*

---

## Step 4: Install Frontend Dependencies

1. Navigate back to the root directory:
   ```bash
   cd ..
   ```

2. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```

3. Install all required packages:
   ```bash
   npm install
   ```

4. Wait for installation to complete (this may take 2-3 minutes)

---

## Step 5: Start MongoDB (If using Local MongoDB)

**Windows:**
- MongoDB should start automatically as a service
- Or manually start: Open Services and start "MongoDB" service

**Mac/Linux:**
```bash
mongod
```

**Verify MongoDB is running:**
- Check if you can connect (optional): `mongosh` or `mongo`

---

## Step 6: Start the Backend Server

1. Open a **new terminal/command prompt window**

2. Navigate to backend folder:
   ```bash
   cd C:\Users\ASUS\Downloads\qwik-invoice-gen-main\backend
   ```

3. Start the server:
   ```bash
   npm start
   ```

4. You should see:
   ```
   MongoDB Connected: localhost (or your cluster name)
   Server running on port 5000
   ```

5. **Keep this terminal window open** - the server must keep running

---

## Step 7: Start the Frontend Development Server

1. Open **another new terminal/command prompt window**

2. Navigate to frontend folder:
   ```bash
   cd C:\Users\ASUS\Downloads\qwik-invoice-gen-main\frontend
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. You should see:
   ```
   VITE v5.x.x  ready in xxx ms

   ➜  Local:   http://localhost:3000/
   ➜  Network: use --host to expose
   ```

5. **Keep this terminal window open** - the dev server must keep running

---

## Step 8: Access the Website

1. Open your web browser (Chrome, Firefox, Edge, etc.)

2. Navigate to:
   ```
   http://localhost:3000
   ```

3. You should see the **Invoice Generator** interface!

---

## Troubleshooting

### Backend Issues

**Problem: MongoDB connection error**
- **Solution:** 
  - Verify MongoDB is running (check services)
  - Check `.env` file has correct connection string
  - For Atlas: Ensure IP whitelist includes your IP (0.0.0.0/0 for testing)

**Problem: Port 5000 already in use**
- **Solution:** 
  - Change PORT in `.env` to another port (e.g., 5001)
  - Update frontend `vite.config.js` proxy target to match

**Problem: Module not found errors**
- **Solution:** 
  - Delete `node_modules` folder in backend
  - Run `npm install` again

### Frontend Issues

**Problem: Port 3000 already in use**
- **Solution:** 
  - Vite will automatically use the next available port (3001, 3002, etc.)
  - Check the terminal output for the actual port

**Problem: Cannot connect to backend API**
- **Solution:** 
  - Verify backend is running on port 5000
  - Check `vite.config.js` proxy configuration
  - Ensure CORS is enabled in backend (it should be)

**Problem: Page shows blank or errors**
- **Solution:** 
  - Check browser console (F12) for errors
  - Verify all dependencies are installed
  - Try clearing browser cache

### General Issues

**Problem: npm install fails**
- **Solution:**
  - Update npm: `npm install -g npm@latest`
  - Clear npm cache: `npm cache clean --force`
  - Try deleting `package-lock.json` and `node_modules`, then reinstall

**Problem: Changes not reflecting**
- **Solution:**
  - Frontend: Vite auto-reloads (save file to trigger)
  - Backend: Restart the server (Ctrl+C, then `npm start`)

---

## Quick Start Commands Summary

```bash
# Terminal 1 - Backend
cd backend
npm install
# Create .env file with MongoDB connection
npm start

# Terminal 2 - Frontend  
cd frontend
npm install
npm run dev

# Browser
# Open http://localhost:3000
```

---

## Stopping the Servers

To stop the servers:
1. Go to each terminal window
2. Press `Ctrl + C`
3. Confirm if prompted

---

## Next Steps

Once the website is running:
1. Fill in invoice details in the form
2. Watch the live preview update
3. Try different templates (Professional, Modern, Minimal)
4. Add line items and taxes
5. Save invoices to the database
6. Export as PDF or PNG

Enjoy using the Invoice Generator! 🎉


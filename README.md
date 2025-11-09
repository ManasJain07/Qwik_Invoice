# Invoice Generator

A full-stack invoice generator application built with ReactJS, Node.js, and MongoDB. Create, customize, and export professional invoices with multiple templates.

## Tech Stack

- **Frontend**: ReactJS, HTML, CSS, JavaScript
- **Backend**: Node.js, Express
- **Database**: MongoDB
- **Build Tool**: Vite

## Features

- ✨ Create professional invoices with real-time preview
- 🎨 Multiple invoice templates (Professional, Modern, Minimal)
- 💾 Save invoices to MongoDB database
- 📥 Export invoices as PDF or PNG
- 📋 View and manage saved invoices
- 💰 Support for multiple currencies (USD, EUR, GBP, INR)
- 🧮 Automatic tax calculations
- 📱 Responsive design

## Project Structure

```
.
├── backend/          # Node.js backend
│   ├── config/
│   │   └── database.js          # Database connection
│   ├── models/
│   │   └── Invoice.js           # Invoice schema/model
│   ├── routes/
│   │   └── invoiceRoutes.js     # Invoice routes
│   ├── controllers/
│   │   └── invoiceController.js # Invoice logic
│   ├── server.js
│   └── package.json
├── frontend/         # React frontend
│   ├── src/
│   │   ├── components/          # React components
│   │   ├── pages/               # Page components
│   │   ├── services/            # API services
│   │   ├── utils/               # Utility functions
│   │   └── ...
│   ├── public/
│   │   └── index.html
│   └── package.json
└── README.md
```

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

> 📖 **For detailed step-by-step instructions, see [SETUP_GUIDE.md](./SETUP_GUIDE.md)**

## Installation

### 1. Install Backend Dependencies

```bash
cd backend
npm install
```

### 2. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the `backend` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/invoice-generator
NODE_ENV=development
```

For MongoDB Atlas, use:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/invoice-generator
```

## Running the Application

### 1. Start MongoDB

Make sure MongoDB is running on your system. If using MongoDB Atlas, ensure your connection string is correct.

### 2. Start the Backend Server

```bash
cd backend
npm start
```

The server will run on `http://localhost:5000`

### 3. Start the Frontend Development Server

In a new terminal:

```bash
cd frontend
npm run dev
```

The frontend will run on `http://localhost:3000`

## Usage

1. Open your browser and navigate to `http://localhost:3000`
2. Fill in the invoice details in the form on the left
3. Watch the live preview update on the right
4. Choose from different templates (Professional, Modern, Minimal)
5. Add line items and taxes as needed
6. Save your invoice to the database
7. Export as PDF or PNG when ready

## API Endpoints

- `GET /api/invoices` - Get all invoices
- `GET /api/invoices/:id` - Get a single invoice
- `POST /api/invoices` - Create a new invoice
- `PUT /api/invoices/:id` - Update an invoice
- `DELETE /api/invoices/:id` - Delete an invoice
- `GET /api/health` - Health check

## Building for Production

### Build Frontend

```bash
cd frontend
npm run build
```

The built files will be in the `frontend/dist` directory.

### Production Deployment

1. Build the frontend
2. Serve the frontend build files (using a static file server or integrate with Express)
3. Set `NODE_ENV=production` in your environment variables
4. Start the backend server

## License

MIT

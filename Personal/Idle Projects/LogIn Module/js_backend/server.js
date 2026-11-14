
const express = require('express');
const cors = require('cors');
const path = require('path');

// Fetches env file from outside parent folder
require('dotenv').config({
    path: path.resolve(__dirname, '../common/.env')
});


const app = express();

const PORT = process.env.BACKEND_PORT || 3000;

// Middleware
app.use(cors({
    origin: [
        'http://localhost:5500',
        'http://127.0.0.1:5500',
        'http://localhost:5501',
        'http://127.0.0.1:5501',
    ]
}));

app.use(express.json());


// Health Check API
app.get('/IsOnline', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Backend is running successfully!'
    });
});


// Start Server
app.listen(PORT, () => {
    console.log(`Backend running at http://localhost:${PORT}`);
});

// A simple Express server to demonstrate the working APIs
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Enable CORS for all routes (CRITICAL for local testing with the frontend)
app.use(cors());
app.use(express.json());

// --- Simple JSON API (GET /api/courses) ---
app.get('/api/courses', (req, res) => {
    try {
        const filePath = path.join(__dirname, 'data', 'courses.json');
        const data = fs.readFileSync(filePath, 'utf-8');
        console.log('API Hit: /api/courses (Simple JSON)');
        res.status(200).json(JSON.parse(data));
    } catch (error) {
        res.status(500).json({ error: 'Could not read courses data' });
    }
});

// --- Nested JSON API (GET /api/info) ---
app.get('/api/info', (req, res) => {
    try {
        const filePath = path.join(__dirname, 'data', 'nested_info.json');
        const data = fs.readFileSync(filePath, 'utf-8');
        console.log('API Hit: /api/info (Nested JSON)');
        res.status(200).json(JSON.parse(data));
    } catch (error) {
        res.status(500).json({ error: 'Could not read nested info data' });
    }
});

// --- Fees Data API (GET /api/fees) - Used by the Modal ---
app.get('/api/fees', (req, res) => {
    try {
        const filePath = path.join(__dirname, 'data', 'fees.json');
        const data = fs.readFileSync(filePath, 'utf-8');
        console.log('API Hit: /api/fees (Modal Data)');
        // Simulate network latency for a realistic experience
        setTimeout(() => {
            res.status(200).json(JSON.parse(data));
        }, 500);
    } catch (error) {
        res.status(500).json({ error: 'Could not read fees data' });
    }
});


app.listen(PORT, () => {
    console.log(`Mock API Server running at http://localhost:${PORT}`);
    console.log(`Available Endpoints:
  - Simple JSON: http://localhost:${PORT}/api/courses
  - Nested JSON: http://localhost:${PORT}/api/info
  - Fees Modal:  http://localhost:${PORT}/api/fees
  
  Remember to update the URLs in lp1.html and lp2.html!`);
});
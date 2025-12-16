// ===============================================
// CODE FOR: server.js (Backend Server Logic)
// This file runs on Render.
// ===============================================

const express = require('express');
const cors = require('cors'); 
const app = express();

// Use port 3000 locally, or the port provided by Render/hosting environment
const PORT = process.env.PORT || 3000; 

// Middleware to parse incoming JSON data (e.g., when saving a score)
app.use(express.json());

// ⚠️ IMPORTANT: CORS Configuration 
// We are setting the origin to your new live Frontend URL.
const corsOptions = {
    // 🔑 UPDATED: This is the URL your Frontend game is running on.
    origin: 'https://game-8w3t.onrender.com', 
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true, 
};
app.use(cors(corsOptions));


// ===================================
// API ROUTES
// ===================================

// Health Check Route (Test if server is running)
app.get('/', (req, res) => {
    res.send('GeoGuessr Backend Server is running successfully!');
});

// 1. GET LOCATION Route (Called by the game to get a new location)
app.get('/game-data', (req, res) => {
    // Simple logic to generate a random location (this will be improved later)
    const lat = (Math.random() * 140) - 70; // -70 to +70
    const lng = (Math.random() * 360) - 180; // -180 to +180

    res.json({ 
        latitude: lat,
        longitude: lng,
        message: "Random location served from backend."
    });
});

// 2. SAVE SCORE Route (Called by the game when the round ends)
app.post('/save-score', (req, res) => {
    const { playerName, score } = req.body;
    
    // In a final version, this is where you would save the score to a database.
    console.log(`[LOG] Score received: Player: ${playerName}, Score: ${score}`);
    
    res.status(201).json({ 
        success: true, 
        message: `Score for ${playerName} received by the server.` 
    });
});


// ===================================
// START THE SERVER
// ===================================

app.listen(PORT, () => {
    console.log(`Backend server listening on port ${PORT}`);
});

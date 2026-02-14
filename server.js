const express = require("express");
const path = require("path");
const app = express();
const port = 3000;


const story = [
    " You open your eyes in a floating city above the clouds, golden sunlight shining on crystal towers.",
    "A mechanical dragon flies across the sky, its wings glowing with blue energy.",
    "In the distance, alarm bells ring — the city's power core is failing!",
    "A holographic map appears before you, showing two routes: the Sky Bridge or the Underground Engine Room.",
    "If you choose the Sky Bridge, you must outrun storm winds and broken platforms.",
    "If you choose the Engine Room, you must solve ancient tech puzzles to restart the core.",
    "After facing danger with courage and intelligence, you finally reach the heart of the power crystal.",
    "You restore the energy flow, and the floating city glows brighter than ever before.",
    " The citizens cheer your name as fireworks light up the sky. You are now the Guardian of the Sky Realm! 🚀✨"
];


app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});


app.get("/story", (req, res) => {
    res.json(story);
});


app.listen(port, () => {
    console.log(`Adventure game running at http://localhost:${port}`);
});

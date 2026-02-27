// script.js - REPLACE YOUR ENTIRE FILE WITH THIS

// Array of simple colors
const simpleColors = ["#ff6b6b", "#4ecdc4", "#45b7d1", "#96ceb4", "#ffeaa7", "#dfe6e9", "#ff9ff3", "#feca57"];

// Current mode: 'simple' or 'hex'
let currentMode = 'simple';

// DOM elements
const colorDisplay = document.getElementById('colorDisplay');
const btn = document.getElementById('btn');

// Set color mode (called from nav buttons) - MAKE IT GLOBAL
window.setMode = function(mode) {
    currentMode = mode;
    const buttons = document.querySelectorAll('.nav-links .btn');
    buttons.forEach(button => {
        if(button.textContent.toLowerCase().includes(mode)) {
            button.style.background = '#2c3e50';
            button.style.color = 'white';
        } else {
            button.style.background = 'transparent';
            button.style.color = '#2c3e50';
        }
    });
}

// Generate random hex color
function getRandomHex() {
    const hex = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    return hex;
}

// Get random simple color from array
function getRandomSimple() {
    return simpleColors[Math.floor(Math.random() * simpleColors.length)];
}

// Main function to change color - MAKE IT GLOBAL for onclick
window.changeColor = function() {
    let newColor;
    
    if (currentMode === 'simple') {
        newColor = getRandomSimple();
    } else {
        newColor = getRandomHex();
    }
    
    document.body.style.backgroundColor = newColor;
    colorDisplay.textContent = newColor;
}

// Set initial mode (simple)
window.setMode('simple');

// Optional: Add keyboard support
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        window.changeColor();
    }
});
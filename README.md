# Typespeed ⌨️

A browser-based typing speed test built with HTML, CSS and vanilla JavaScript. Pick a time limit, type the passage and get your WPM and accuracy.

## Features
- Time limits of 30 seconds, 1, 2 or 5 minutes
- Timer starts on your first keystroke
- WPM and accuracy shown when time runs out
- Restart the test without reloading the page

## Tech Stack
- HTML5
- CSS3 (Flexbox)
- JavaScript (DOM manipulation, events, `sessionStorage`)

## Project Structure
├── index.html    # Home page: time selection
├── style1.css
├── script1.js    # Saves the chosen time and opens the test
├── index2.html   # Typing test page
├── style2.css
└── script2.js    # Timer, input and scoring

## Getting Started
1. Clone the repository:
   git clone https://github.com/Sushant-prashar/Typing-speed.git
2. Open `index.html` in your browser. No installation is needed.

## How to Use
1. Select a time limit and click **Start**.
2. On the test page, click **Start** again.
3. Type the passage shown. The timer begins with your first keystroke.
4. See your results when the timer reaches zero.

## Scoring
- **WPM** = (correct characters ÷ 5) ÷ minutes
- **Accuracy** = correct characters ÷ typed characters × 100

## Future Improvements
- Random passages
- Live highlighting of mistakes
- Mobile-friendly layout
- Best score history

## Author
Sushant Prashar
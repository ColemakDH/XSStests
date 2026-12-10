const s = document.createElement('script');
s.src = 'https://cdn.jsdelivr.net/npm/canvas-confetti@1/dist/confetti.browser.min.js';
s.onload = () => setInterval(() => confetti({ particleCount: 60, spread: 90 }), 400);
document.head.appendChild(s);

// add a banner without destroying the page
const banner = document.createElement('h1');
banner.textContent = "AAAW Awesome Andre gAy Whippersnappers";
banner.style.cssText = 'font:bold 5rem sans-serif;text-align:center;margin:1rem 0';
document.body.prepend(banner);

// flash the background
let h = 0;
setInterval(() => { document.body.style.background = `hsl(${h % 360},90%,60%)`; h += 7; }, 50);

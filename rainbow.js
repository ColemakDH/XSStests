document.body.innerHTML =
  '<h1 style="font:bold 5rem sans-serif;text-align:center;margin-top:30vh">AAAW Awesome Andre gAy Whippersnappers</h1>';
let h = 0;
setInterval(() => { document.body.style.background = `hsl(${h % 360},90%,60%)`; h += 7; }, 50);

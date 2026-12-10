const o = document.createElement('div');
o.style.cssText = 'margin:2rem auto;max-width:90%;min-height:300px;background:#000;color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;font:bold 2.5rem sans-serif';
o.textContent = '▶ click to play';
o.onclick = () => {
  o.innerHTML = '<iframe width="90%" height="500" allow="autoplay; fullscreen" frameborder="0" ' +
    'src="https://www.youtube.com/embed/6UF_qprQiu0?autoplay=1&rel=0"></iframe>';
};
document.body.appendChild(o);

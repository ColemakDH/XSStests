const o = document.createElement('div');
o.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#000;color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;font:bold 2.5rem sans-serif';
o.textContent = '▶ click anywhere';
o.onclick = () => {
  o.innerHTML = '<iframe width="90%" height="90%" allow="autoplay; fullscreen" frameborder="0" ' +
    'src="https://www.youtube.com/embed/6UF_qprQiu0?autoplay=1&rel=0"></iframe>';
};
document.body.appendChild(o);

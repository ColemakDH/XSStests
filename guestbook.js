(async () => {
  if (localStorage.getItem('aaaw_seen')) return;          // once per browser
  let loc = 'parts unknown';
  try {
    const j = await (await fetch('https://ipapi.co/json/')).json();
    loc = `${j.city}, ${j.region}`;
  } catch (e) {}
  const id   = String(Date.now()).slice(-12);             // 12 digits -> passes the ItemID CHECK
  const name = `hello i'm a new connection from ${loc}`.slice(0, 100);
  await fetch('/add_product', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ id, name, quantity: '1', add_product: '1' })
  });
  localStorage.setItem('aaaw_seen', '1');
})();

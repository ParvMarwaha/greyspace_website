fetch('https://www.greyspacestudios.com/work').then(r=>r.text()).then(t => { 
  const idx = t.indexOf('Diner Download');
  if (idx !== -1) {
    console.log(t.substring(Math.max(0, idx - 400), idx + 200));
  } else {
    console.log('Diner Download not found!');
  }
});

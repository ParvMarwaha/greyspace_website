fetch('https://www.greyspacestudios.com/work').then(r=>r.text()).then(t => { 
  const regex = /<img[^>]+src=["']([^"']+)["'][^>]*alt=["'][^"']*diner download[^"']*["']/i; 
  const match = t.match(regex);
  console.log('Alt tag match:', match ? match[1] : 'Not found'); 
  const allMatches = [...t.matchAll(/<img[^>]+src=["']([^"']+)["']/gi)].map(m => m[1]); 
  console.log('All images:', allMatches.join('\n'));
});

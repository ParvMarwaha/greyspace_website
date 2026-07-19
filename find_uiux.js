fetch('https://www.greyspacestudios.com/work').then(r=>r.text()).then(t => { 
  const parts = t.split('class="image-43'); 
  let found = 0;
  for(let i=1; i<parts.length; i++) {
    const p = parts[i];
    if(p.includes('UI/UX') || p.includes('UI UX') || p.includes('UI/ UX')){ 
      // The image might be in the previous part or start of this part
      console.log('--- MATCH ---');
      console.log(t.substring(t.indexOf(p) - 200, t.indexOf(p) + 400));
      found++;
      if (found >= 2) break; // just need a couple to check
    } 
  }
})

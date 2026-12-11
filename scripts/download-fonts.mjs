import fs from 'node:fs/promises';
await fs.mkdir('public/fonts',{recursive:true});
const css = await (await fetch('https://fonts.googleapis.com/css2?family=Allura&family=Cormorant+Garamond:ital,wght@0,300..700;1,300..700&family=Manrope:wght@200..800&display=swap',{headers:{'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'}})).text();
const blocks=[...css.matchAll(/\/\* latin \*\/\s*(@font-face\s*\{[^}]+\})/g)].map(m=>m[1]);
for (const block of blocks) {
  const family=block.match(/font-family: '([^']+)'/)[1];
  const italic=block.includes('font-style: italic');
  const url=block.match(/url\(([^)]+)\)/)[1];
  const name=family==='Allura'?'allura':family==='Manrope'?'manrope':italic?'cormorant-italic':'cormorant';
  const response=await fetch(url);if(!response.ok)throw Error(`Font request failed: ${response.status}`);
  await fs.writeFile(`public/fonts/${name}.woff2`,Buffer.from(await response.arrayBuffer()));
  console.log(`Saved ${name}`);
}
if(blocks.length!==4)throw Error(`Expected four fonts, received ${blocks.length}.`);

import sharp from 'sharp';
import fs from 'node:fs/promises';
const input='public/images/profile/ganesh-naidu.png';
for(const width of [360,683]){const output='public/images/profile/ganesh-naidu-'+width+'.webp';await sharp(input).resize({width,withoutEnlargement:true}).webp({quality:86,effort:5}).toFile(output);console.log('Optimized portrait '+width+'w: '+(await fs.stat(output)).size+' bytes (original unchanged)');}

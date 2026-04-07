const fs = require('fs');
const heicConvert = require('heic-convert');
const path = require('path');

const dir = 'public/images';
const files = fs.readdirSync(dir).filter(f => f.toLowerCase().endsWith('.heic'));

(async () => {
  for (let file of files) {
    try {
      const inputBuffer = fs.readFileSync(path.join(dir, file));
      const outputBuffer = await heicConvert({
        buffer: inputBuffer,
        format: 'JPEG',
        quality: 0.8
      });
      fs.writeFileSync(path.join(dir, file.replace(/\.HEIC$/i, '.jpg')), outputBuffer);
      console.log('Converted', file);
      // Remove original HEIC to save space
      fs.unlinkSync(path.join(dir, file));
    } catch(err) {
      console.error('Error converting ' + file + ':', err);
    }
  }
  console.log('All conversions done');
})();

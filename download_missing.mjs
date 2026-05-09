import fs from 'fs';
import path from 'path';
import https from 'https';

const devicons = {
  'java.svg': 'java/java-original',
  'css.svg': 'css3/css3-original',
  'oracle.svg': 'oracle/oracle-original',
  'aws.svg': 'amazonwebservices/amazonwebservices-original-wordmark'
};

const dir = path.join(process.cwd(), 'public', 'images', 'skills');

for (const [filename, slug] of Object.entries(devicons)) {
  const url = `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${slug}.svg`;
  const dest = path.join(dir, filename);
  
  https.get(url, (res) => {
    if (res.statusCode === 200) {
      const file = fs.createWriteStream(dest);
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        console.log(`Downloaded ${filename}`);
      });
    } else {
      console.log(`Failed to download ${filename}: ${res.statusCode}`);
    }
  });
}

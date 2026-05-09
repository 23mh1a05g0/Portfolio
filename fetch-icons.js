const fs = require('fs');
const https = require('https');
const path = require('path');

const deviconUrl = (name, variant = 'original') => 
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${name}/${name}-${variant}.svg`;

const icons = {
  'react.svg': deviconUrl('react'),
  'flutter.svg': deviconUrl('flutter'),
  'javascript.svg': deviconUrl('javascript'),
  'nodejs.svg': deviconUrl('nodejs'),
  'firebase.svg': deviconUrl('firebase', 'plain'),
  'mongodb.svg': deviconUrl('mongodb'),
  'java.svg': deviconUrl('java'),
  'docker.svg': deviconUrl('docker'),
  'github.svg': deviconUrl('github'),
  'tailwind.svg': deviconUrl('tailwindcss'),
  'c.svg': deviconUrl('c'),
  'cpp.svg': deviconUrl('cplusplus'),
  'dart.svg': deviconUrl('dart'),
  'html.svg': deviconUrl('html5'),
  'css.svg': deviconUrl('css3'),
  'express.svg': deviconUrl('express'),
  'mysql.svg': deviconUrl('mysql'),
  'oracle.svg': deviconUrl('oracle'),
  'aws.svg': deviconUrl('amazonwebservices', 'original-wordmark'),
  'jenkins.svg': deviconUrl('jenkins'),
  'ansible.svg': deviconUrl('ansible'),
  'git.svg': deviconUrl('git'),
  'linux.svg': deviconUrl('linux'),
  'figma.svg': deviconUrl('figma'),
  'postman.svg': deviconUrl('postman'),
  // Fallbacks for rest-api
  'rest-api.svg': deviconUrl('chrome') // Just a placeholder
};

const destFolder = path.join(__dirname, 'public', 'images', 'skills');

if (!fs.existsSync(destFolder)) {
  fs.mkdirSync(destFolder, { recursive: true });
}

Object.entries(icons).forEach(([filename, url]) => {
  const filepath = path.join(destFolder, filename);
  https.get(url, (res) => {
    if (res.statusCode === 200) {
      const file = fs.createWriteStream(filepath);
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        console.log(`Downloaded ${filename}`);
      });
    } else {
      console.log(`Failed to download ${filename}: HTTP ${res.statusCode}`);
      // Fallback for some common variants if original fails
      if (res.statusCode === 404 && url.includes('-original')) {
         const newUrl = url.replace('-original.svg', '-plain.svg');
         https.get(newUrl, (res2) => {
           if (res2.statusCode === 200) {
             const file = fs.createWriteStream(filepath);
             res2.pipe(file);
             console.log(`Downloaded ${filename} (plain)`);
           }
         });
      }
    }
  }).on('error', (err) => {
    console.error(`Error downloading ${filename}: ${err.message}`);
  });
});

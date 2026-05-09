import fs from 'fs';
import path from 'path';
import https from 'https';

const icons = {
  'java.svg': 'java',
  'c.svg': 'c',
  'cpp.svg': 'cplusplus',
  'dart.svg': 'dart',
  'html.svg': 'html5',
  'css.svg': 'css3',
  'javascript.svg': 'javascript',
  'flutter.svg': 'flutter',
  'react.svg': 'react',
  'tailwind.svg': 'tailwindcss',
  'nodejs.svg': 'nodedotjs',
  'express.svg': 'express',
  'rest-api.svg': 'json',
  'mongodb.svg': 'mongodb',
  'mysql.svg': 'mysql',
  'oracle.svg': 'oracle',
  'aws.svg': 'amazonaws',
  'docker.svg': 'docker',
  'jenkins.svg': 'jenkins',
  'ansible.svg': 'ansible',
  'git.svg': 'git',
  'github.svg': 'github',
  'linux.svg': 'linux',
  'firebase.svg': 'firebase',
  'figma.svg': 'figma',
  'postman.svg': 'postman'
};

const dir = path.join(process.cwd(), 'public', 'images', 'skills');
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
}

for (const [filename, slug] of Object.entries(icons)) {
  const url = `https://cdn.simpleicons.org/${slug}`;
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
  }).on('error', (err) => {
    console.error(`Error downloading ${filename}:`, err.message);
  });
}

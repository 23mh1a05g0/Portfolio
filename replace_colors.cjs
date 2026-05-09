const fs = require('fs');
const path = require('path');

function findAndReplaceInDir(dir) {
  const files = fs.readdirSync(dir);

  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      findAndReplaceInDir(fullPath);
    } else if (fullPath.endsWith('.jsx')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      if (content.includes('yellow')) {
        content = content.replace(/yellow-/g, 'red-');
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log(`Updated ${fullPath}`);
      }
    }
  }
}

findAndReplaceInDir(path.join(__dirname, 'src'));
console.log('Replacement complete.');

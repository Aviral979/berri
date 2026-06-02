const fs = require('fs');
const path = require('path');
const dir = 'c:/Users/91914/Desktop/country';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html') && f !== 'adm.html');

for (const file of files) {
  const fp = path.join(dir, file);
  let content = fs.readFileSync(fp, 'utf8');
  
  // Update opacity
  content = content.replace(/opacity:0\.05;/g, 'opacity:0.2;');
  content = content.replace(/this\.style\.opacity='0\.05'/g, "this.style.opacity='0.2'");
  
  fs.writeFileSync(fp, content, 'utf8');
  console.log('Updated opacity in ' + file);
}

const fs = require('fs');
const path = require('path');
const dir = 'c:\\Users\\91914\\Desktop\\country';

fs.readdirSync(dir).forEach(file => {
  if (file.endsWith('.html')) {
    let content = fs.readFileSync(path.join(dir, file), 'utf8');
    
    if (!content.includes('Customer Service')) {
      content = content.replace(/<li><a href="sustainability\.html">Sustainability<\/a><\/li>/g, '<li><a href="sustainability.html">Sustainability</a></li><li><a href="contact.html">Customer Service</a></li>');
      fs.writeFileSync(path.join(dir, file), content);
    }
  }
});
console.log('Customer Service link added to all HTML files.');

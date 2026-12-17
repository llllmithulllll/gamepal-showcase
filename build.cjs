const fs = require('node:fs')
fs.mkdirSync('dist', {recursive: true})
for (const file of ['index.html', 'style.css', 'sky.js', 'tour.js', 'assets']) {
  fs.cpSync(file, 'dist/' + file, {recursive: true})
}

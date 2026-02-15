const fs = require('fs');
const path = require('path');
const filename = path.resolve(__dirname, '../index.js');
// fs.readFile(filename, 'utf-8', (err, data) => {
//   console.log(data);
// });

// fs.promises.readFile(__filename, { encoding: 'utf-8', flag: '' }).then(data => {
//   console.log(data);
// });

async function getContent(filename) {
  const content = await fs.promises.readFile(filename, 'utf-8');
  console.log(content);
}
getContent(filename);

const fs = require('fs');
const path = require('path');

async function copy() {
  const from = path.resolve(__dirname, './tmp/1.txt');
  const to = path.resolve(__dirname, './tmp/1.copy.js');
  console.time('method2');

  const rs = fs.createReadStream(from);
  const ws = fs.createWriteStream(to);

  rs.pipe(ws);

  rs.on('close', () => {
    console.timeEnd('method2');
  });
}

copy();

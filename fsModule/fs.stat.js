const fs = require('fs');
const path = require('path');

const filename = path.resolve(__dirname, '../index.js');

async function test() {
  const stat = await fs.promises.stat(filename);
  console.log(stat);
  console.log('是否是文件', stat.isFile());
  console.log('是否是目录', stat.isDirectory());
}

test();

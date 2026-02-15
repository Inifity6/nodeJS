const fs = require('fs');
const path = require('path');
const filename = path.resolve(__dirname, './tmp/2.txt');

const ws = fs.createWriteStream(filename, {
  encoding: 'utf-8',
  flags: 'a', //追加内容
  highWaterMark: 3, //每次最多写入的字节数，默认值为64*1024，即64kb
});

let i = 0;
function write() {
  let flag = true;
  while (i < 1024 && flag) {
    flag = ws.write('b'); //写入b,得到下一次是否能直接写
    i++;
  }
}

write();

ws.on('drain', () => {
  write(); //写入队列清空时，继续写
});

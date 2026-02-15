const fs = require('fs');
const path = require('path');
const filename = path.resolve(__dirname, './tmp/1.txt');

const rs = fs.createReadStream(filename, {
  encoding: 'utf-8',
  highWaterMark: 1,
  autoClose: true, //读完后会自动关闭，默认为true
});

rs.on('open', () => {
  console.log('文件被打开了');
});

rs.on('error', () => {
  console.log('出错了');
});

rs.on('data', chunk => {
  console.log('读到了一部分数据', chunk);
  rs.pause(); //暂停读取，会触发pause事件
});

rs.on('pause', () => {
  console.log('暂停读取了');
  setTimeout(() => {
    rs.resume(); //恢复读取，会触发resume事件
  }, 1000);
});

rs.on('resume', () => {
  console.log('恢复读取了');
});

rs.on('end', () => {
  console.log('全部数据读取完毕');
});

rs.on('close', () => {
  console.log('文件关闭了');
});

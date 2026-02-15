const fs = require('fs');
const path = require('path');

//野蛮复制
async function method1() {
  const from = path.resolve(__dirname, './tmp/1.txt');
  const to = path.resolve(__dirname, './tmp/1.copy.txt');
  console.time('方式一');
  const content = fs.promises.readFile(from);
  await fs.promises.writeFile(to, content);
  console.timeEnd('方式一');
  console.log('复制完成');
}

//优雅复制
async function method2() {
  const from = path.resolve(__dirname, './tmp/1.txt');
  const to = path.resolve(__dirname, './tmp/1.copy.txt');
  console.time('方式二');

  const rs = fs.createReadStream(from);
  const ws = fs.createWriteStream(to);

  rs.on('data', chunk => {
    const flag = ws.write(chunk);
    if (!flag) {
      //表明下一次写入会造成背压，则暂停读取
      rs.pause();
    }
  });

  ws.on('drain', () => {
    //当写入队列清空时，恢复读取
    rs.resume();
  });

  rs.on('close', () => {
    //数据读取完毕,结束写入
    ws.end();
    console.timeEnd('方式二');
    console.log('复制完成');
  });
}

method2();

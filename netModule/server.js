const net = require('net');
const path = require('path');
const fs = require('fs');

//创建服务器，返回一个server对象
const server = net.createServer();

//监听57058端口
server.listen(57058);

server.on('listening', () => {
  console.log('was listening');
});

//事件监听会得到一个socket对象,用于和客户端传输数据
server.on('connection', socket => {
  console.log('有客户端连接到服务器');
  socket.on('data', async () => {
    const filename = path.resolve(
      __dirname,
      '../../HonorOfKingsOfficialWebsite/img/bg.jpg'
    );
    const bodyBuffer = await fs.promises.readFile(filename);
    const headBuffer = Buffer.from(
      `HTTP/1.1 200 OK
Content-type: image/jpeg

`,
      'utf-8'
    );
    const result = Buffer.concat([headBuffer, bodyBuffer]);
    socket.write(result);
    socket.end();
  });

  socket.on('end', () => {
    console.log('连接关闭了');
  });
});

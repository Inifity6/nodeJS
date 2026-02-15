const net = require('net');

//和服务器建立连接，返回一个特殊文件socket
//在node中表现为一个双工流对象
const socket = net.createConnection(
  {
    host: 'www.baidu.com',
    port: 80,
  },
  () => {
    console.log('connected succseeful!');
  }
);

let receive = null;

/**
 * 提炼出响应字符串的消息头和消息体
 * @param {string} response 响应内容
 * @returns {object}
 */
function parseResponse(response) {
  const index = response.indexOf('\r\n\r\n');
  const head = response.substring(0, index);
  const body = response.substring(index + 2);
  const headParts = head.split('\r\n');
  const headerArray = headParts.slice(1).map(str => {
    return str.split(':').map(s => s.trim());
  });
  const header = headerArray.reduce((a, b) => {
    a[b[0]] = b[1];
    return a;
  }, {});
  return {
    header,
    body: body.trimStart(),
  };
}

/**
 * 是否全部接收完毕
 * @returns boolean
 */
function isOver() {
  //需要接收的消息体的总字节数
  const contentLength = +receive.header['Content-Length'];
  const curReceivedLength = Buffer.from(receive.body, 'utf-8').byteLength;
  return curReceivedLength > contentLength;
}

//通过监听流的内容获取数据
socket.on('data', chunk => {
  const responce = chunk.toString('utf-8');
  //首次接收
  if (!receive) {
    receive = parseResponse(responce);
    if (isOver()) {
      socket.end();
    }
    return;
  }
  receive.body += responce;
  if (isOver()) {
    //客户端主动结束连接
    socket.end();
    return;
  }
});

//通过向流写入内容发送数据
//Connection:keep-alive 表示长连接模式
socket.write(`GET / HTTP/1.1
Host:www.baidu.com
Connection:keep-alive

`);

socket.on('close', () => {
  console.log('is over!', receive);
});

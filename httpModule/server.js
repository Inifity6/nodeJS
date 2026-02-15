const http = require('http');
const url = require('url');

const server = http.createServer((req, res) => {
  handleReq(req);
  res.statusCode = 200;
  res.setHeader('a', '1');
  res.write(`<h1>Hello</h1>`);
  res.end();
});

server.listen(9527);

server.on('listening', () => {
  console.log('server listen 9527');
});

function handleReq(req) {
  console.log('有请求来啦');

  const urlobj = url.parse(req.url);
  console.log('请求路径', urlobj);

  console.log('请求方法', req.method);
  console.log('请求头', req.headers);

  let body = '';
  req.on('data', chunk => {
    body += chunk.toString('utf-8');
  });

  req.on('end', () => {
    console.log('请求体', body);
  });
}

const http = require('http');

const request = http.request(
  'http://bilbil.com',
  {
    method: 'GET',
  },
  resp => {
    console.log('服务器响应的状态码', resp.statusCode);
    console.log('服务器响应头', resp.headers);

    let result = '';
    resp.on('data', chunk => {
      result += chunk.toString('utf-8');
    });

    resp.on('end', () => {
      // console.log(JSON.parse(result));
      console.log(result);
    });
  }
);

//表示消息体结束
request.end();

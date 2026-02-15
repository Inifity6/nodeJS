const URL = require('url');
// const url = new URL.URL(
//   'https://localhost:20/index.html?usermane=admin&pwd=111#/afdsfosg'
// );
// console.log(myURL.protocol); //协议 https
// console.log(myURL.host); //主机 localhost
// console.log(myURL.port); //端口号 20
// console.log(url); //对象形式的url
// console.log(url.searchParams.has('pwd'));

const obj = {
  href: 'https://localhost:20/index.html?usermane=admin&pwd=111#/afdsfosg',
  origin: 'https://localhost:20',
  protocol: 'https:',
  username: '',
  password: '',
  host: 'localhost:20',
  hostname: 'localhost',
  port: '20',
  pathname: '/index.html',
  search: '?usermane=admin&pwd=111',
  hash: '#/afdsfosg',
};
const url = URL.format(obj);
console.log(url);

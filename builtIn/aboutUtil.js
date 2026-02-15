const util = require('util');

async function delay(duration = 1000) {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(duration);
    }, duration);
  });
}
const callbackFn = util.callbackify(delay); //将一个异步函数转换为回调形式的函数
// callbackFn(500, (err, d) => {
//   console.log(d);
// });

const obj1 = {
  a: 1,
  b: 2,
  c: {
    a: 0,
    c: 7,
    f: 9,
  },
  d: 3,
};
const obj2 = {
  a: 1,
  b: 2,
  c: {
    a: '0',
    c: 7,
    f: 9,
  },
  d: 3,
};
// console.log(util.isDeepStrictEqual(obj1, obj2)); //是否深度严格相等

function callbackFunc(duration, fn) {
  setTimeout(() => {
    fn(null, duration);
  }, duration);
}
const asyncFn = util.promisify(callbackFunc); //将回调函数转换为异步函数
// async () => {
//   const r = await asyncFn(500);
//   console.log(r);
// };

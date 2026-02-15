const fs = require('fs');
const path = require('path');
const filename = path.resolve(__dirname, '../../test/3.txt');

/**
 * 向文件中写入内容
 * @param {string} filename 文件名
 * @param {string} content 要写入的内容，默认值为空字符串
 * @param {boolean} isAdd 是否为内容追加,默认追加
 */
function writeIn(filename, content = '', isAdd = true) {
  // 1.判断是否为追加内容
  // 1-1.若是追加内容，则在原有内容中添加目前的内容
  // 1-2.若不是追加内容，则将目前内容覆盖原有内容
  if (isAdd) {
    fs.writeFile(
      filename,
      content,
      {
        flag: 'a',
      },
      () => {}
    );
  }
  fs.writeFile(filename, content, () => {});
}
writeIn(filename, 'comming on! do not give up', true);

async function test(filename) {
  // const buffer = Buffer.from('asdf', 'utf-8');
  // await fs.promises.writeFile(filename, buffer);
  fs.writeFile(filename, '{"abc":"123"}', () => {});
  console.log('写入成功！');
}
// console.log(test(filename));

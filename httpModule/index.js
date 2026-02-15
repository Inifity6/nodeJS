const http = require('http');
const URL = require('url');
const path = require('path');
const fs = require('fs');

/**
 *
 * @param {string} filename 文件路径
 * @returns 文件信息对象
 */
async function getStat(filename) {
  try {
    return await fs.promises.stat(filename);
  } catch {
    return null;
  }
}

/**
 * 得到要处理的文件内容
 * @param {string} url
 * @returns
 */
async function getFileContent(url) {
  const urlObj = URL.parse(url);
  let filename;
  filename = path.resolve(__dirname, 'public', urlObj.pathname.substring(1));
  let stat = getStat(filename);
  if (!stat) {
    //文件不存在
    return null;
  } else if (stat.isDirectory()) {
    //文件是一个目录
    filename = path.resolve(
      __dirname,
      'public',
      urlObj.pathname.substring(1),
      'index.html'
    );
    stat = await getStat(filename);
    if (!stat) {
      return null;
    } else {
      return await fs.promises.readFile(filename);
    }
  } else {
    return await fs.promises.readFile(filename);
  }
}

/**
 * 响应请求
 * @param {*} req 请求
 * @param {*} res 响应
 */
async function handler(req, res) {
  const info = await getFileContent(req.url);
  if (info) {
    res.write(info);
  } else {
    res.statusCode = 404;
    res.write('Resouce is not exist');
  }
  res.end();
}

const server = http.createServer(handler);
server.listen(6000);
server.on('listening', () => {
  console.log('Server listening 6000');
});

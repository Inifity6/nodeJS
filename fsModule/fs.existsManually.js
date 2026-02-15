const fs = require('fs');

async function exists(filename) {
  try {
    await fs.promises.stat(filename);
    return true;
  } catch (err) {
    if (err.code === 'ENOENT') {
      return false;
    }
    throw err;
  }
}
async function test(dirname) {
  const result = await exists(dirname);
  if (result) {
    console.log('目录已存在，无需操作');
  } else {
    await fs.promises.mkdir(dirname);
    console.log('目录创建成功');
  }
}

test('nodeJS');

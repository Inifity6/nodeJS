const fs = require('fs');
const path = require('path');

async function test() {
  const fromFilename = path.resolve(
    __dirname,
    '../../imgElement/banner_20221130165052.jpg'
  );
  const buffer = await fs.promises.readFile(fromFilename);
  const toFilename = path.resolve(
    __dirname,
    '../../imgElement/banner.copy.jpg'
  );
  // fs.writeFile(toFilename, buffer, (err, data) => {});
  await fs.promises.writeFile(toFilename, buffer);
  console.log('copy success!');
}
test();

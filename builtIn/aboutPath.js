const path = require('path');
// console.log(path.basename('a/c/f/b.css')); // 'b.css'
// console.log(path.sep); //分段分隔符 windows下为'\' mac下为'/'
// console.log(path.delimiter); //分割符 ';'
// console.log(path.dirname('/foo/bar/acf/b.js')); // /foo/bar/acf
// console.log(path.extname('a/b/c/d.js')); //文件扩展名 '.js'
// console.log(path.join('/foo', 'bar/acf', 'c.js')); // foo/bar/acf/c.js
// console.log(path.normalize('/foo/bar/acf/bfc/..')); // foo/bar/acf
// console.log(path.relative('/data/foo/bar/test', '/data/foo/afc.js')); // ../../afc.js
console.log(path.resolve(__dirname, '/tmp/file')); //C:\tmp\file 转换为绝对路径

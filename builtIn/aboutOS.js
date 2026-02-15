//基本内置模块
const os = require('os');
console.log(os.EOL); //得到操作系统的换行符 \n \r\n
// console.log(os.arch()); //得到操作系统的CPU的架构名 x64
console.log(os.cpus()); //得到CPU核数的信息数组
// console.log(os.freemem() / 2 ** 30); //得到剩余的运行内存空间
// console.log(os.homedir()); //当前用户主目录的字符串路径
// console.log(os.hostname()); //主机名
// console.log(os.tmpdir()); //操作系统默认的临时文件路径

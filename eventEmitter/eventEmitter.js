const { EventEmitter } = require('events');

const ee = new EventEmitter();

ee.on('caress', () => {
  console.log('caress事件触发了');
  console.log('Caress face');
});

const fn2 = () => {
  console.log('kiss事件触发了');
};

ee.on('kiss', fn2);

ee.on('disrobe', (data1, data2) => {
  console.log(`Take off ${data1};Take off ${data2}`);
});

ee.once('lossVirgin', () => {
  console.log('lossVirgin事件触发了', '该事件只触发一次');
});

//触发了名为caress的事件，会依次运行注册的事件函数
ee.emit('caress');

//移除名为kiss事件中的事件处理函数fn2
ee.off('kiss', fn2);

ee.emit('kiss');

ee.emit('disrobe', 'clothes', 'trousers');

ee.emit('lossVirgin');
ee.emit('lossVirgin');

// nodejs提供的websocket包，github地址：https://github.com/sitegui/nodejs-websocket
const wx = require('nodejs-websocket');
const PORT = 3000;

// 没当有用户连接上来时，该函数就会执行一次，并给当前连接的用户创建一个connect对象
const server = wx.createServer(connect => {
  // 每当有用户发送过来数据都会被text事件监听到，并执行fn，参数data为发送过来的数据
  broadcast('来人了');
  connect.on('text', data => {
    console.log('接收到了用户的数据：', data);
    // 给客户端响应数据，该方法只能给当前用户发送消息
    connect.send(data);
    // 通知所有用户
  });
  // 当客户端关闭了websocket连接时，会被监听到；
  connect.on('close', () => {
    console.log('websocket连接断开了');
    broadcast('有人走了');
  });
  // 处理错误
  connect.on('error', () => {
    console.log('用户连接异常');
  });
});

// 定义一个fn，用于给所有用户发消息
function broadcast(msg) {
  server.connections.forEach(item => {
    // server.connections为所有的connect对象数组
    item.send(msg);
  });
}

server.listen(PORT, () => {
  console.log('websocket服务启动成功，监听了端口：' + PORT);
});
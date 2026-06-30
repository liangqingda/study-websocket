const express = require('express');
const app = express();
const server = require('http').Server(app);

app.use(express.static('public'));

app.get('/', function (req, res) {
  res.redirect('/index.html');
});

server.listen(3000, () => {
  console.log('服务启动成功');
});

/* ------------ socket ------------ */
const io = require('socket.io')(server);
io.on('connection', socket => {
  socket.emit('send', { name: 'lqd' });
  socket.on('some', () => {
    console.log('注册的事件some被客户端触发');
  });
});
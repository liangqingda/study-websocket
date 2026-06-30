const http = require('http');
const fs = require('fs');
const app = http.createServer();

app.on('request', (req, res) => {
  fs.readFile(__dirname + '/public/index.html', (err, data) => {
    if (err) {
      res.writeHead(500);
      return res.end('Error loading index.html');
    }

    res.writeHead(200);
    res.end(data);
  });
});

app.listen('3000', () => {
  console.log('服务启动成功');
});

/* ------------ socket ------------ */
const io = require('socket.io')(app);
io.on('connection', socket => {
  socket.emit('send', { name: 'lqd' });
  socket.on('some', () => {
    console.log('注册的事件some被客户端触发');
  });
});
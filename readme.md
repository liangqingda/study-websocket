# client

1. 创建websocket对象

   ```javascript
   // url为websocket的服务地址，即后端接口
   // protocol，可选，指定连接的协议
   const socket = new WebSocket(url, [protocl]);
   ```

2. 事件

   | 事件    | 事件处理程序     | 描述                                                         |
   | ------- | ---------------- | ------------------------------------------------------------ |
   | open    | socket.onopen    | 连接建立时触发                                               |
   | message | socket.onmessage | 客户端接收服务端数据时触发，接收一个参数，为事件信息对象，event.data为socket返回的数据 |
   | error   | socket.onerror   | 通信发生错误时触发                                           |
   | close   | socket.onclose   | 连接关闭时触发                                               |

3. 方法

   | 方法           | 描述             |
   | -------------- | ---------------- |
   | socket.send()  | 使用连接发送数据 |
   | socket.close() | 关闭连接         |

# server（node）

1. `nodejs-websocket`

   nodejs提供的一个封装好的websocket包，用于创建websocket服务；`github地址：https://github.com/sitegui/nodejs-websocket`。

2. 创建websocket服务

   ```javascript
   const wx = require('nodejs-websocket');
   const PORT = 3000;
   
   // 没当有用户连接上来时，该函数的回调就会执行一次，并给当前连接的用户创建一个connect对象，此时server对象地址没有变，只是更新了server内部的数据，比如server.connections
   const server = wx.createServer(connect => {});
   
   server.listen(PORT, () => {
     console.log('websocket服务启动成功，监听了端口：' + PORT);
   });
   ```

3. 事件，由createServer回调的参数监听

   | 事件  | 事件处理程序                   | 描述                                         |
   | ----- | ------------------------------ | -------------------------------------------- |
   | text  | connect.on('text', data => {}) | 当有用户发送过来数据时被触发，数据为参数data |
   | close | connect.on('close', () => {})  | 当客户端关闭了websocket连接时被触发          |
   | error | connect.on('error', () => {})  | 错误处理                                     |

4. 方法

   | 方法        | 方法处理程序         | 描述                        |
   | ----------- | -------------------- | --------------------------- |
   | send        | connect.send('数据') | 向客户端发送数据            |
   | connections | server.connections   | 为所有connect对象组成的数组 |

# socket.io

introduction：一个同时支持客户端和服务端的websocket框架

官方文档： https://socket.io/docs/ 

## server

- 安装：`npm install socket.io`

- 创建一个socket服务

  `const io = require('socket.io')(node服务器)`

- 事件

  | 事件                              | 描述                                                         |
  | --------------------------------- | ------------------------------------------------------------ |
  | io.on('connection', socket=> {})  | 监听用户连接，只要有用户连接，就会被触发，并会有一个自己的socket对象 |
  | socket.on('disconnect', () => {}) | 监听用户断开，只要有用户断开连接，就会被触发                 |

  

- 方法

  | 方法                      | 描述                                                   |
  | ------------------------- | ------------------------------------------------------ |
  | socket.emit(事件名, 数据) | 触发客户端注册的某个事件，只给单个（当前）用户发送数据 |
  | io.emit(事件名, 数据)     | 给所有用户发送数据                                     |
  | socket.on(事件名, fn)     | 注册的事件可以被客户端触发                             |

  

- example（使用http服务）

  ```javascript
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
  ```

- example（使用express）

  ```javascript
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
  ```

  

## client

- example（public/index.hmlt）

  ```html
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <!-- 引入socket.io -->
    <script src="/socket.io/socket.io.js"></script>
    <title>socket.io</title>
  </head>
  <body>
    
    <script>
      // 连接socket服务，参数：服务器地址
      const socket = io('http://localhost:3000');
      socket.on('send', data => {
        console.log('服务端发过来的数据：', data);
      });
      document.onclick = () => {
        socket.emit('some');
      }
    </script>
  
  </body>
  </html>
  ```

## 命名空间

- server

  ```javascript
  const io = require('socket.io')(server);
  // 命名空间chat
  const chat = io
  	.of('/chat')
  	.on('connection', socket => {
      // ...
    });
  // 命名空间news
  const news = io
  	.of('./news')
  	.on('connection', socket => {
      // ...
    });
  ```

- client

  ```html
  <script>
  	const chat = io.connect('http://localhost:3000/chat');
    const news = io.connect('http://localhost:3000/news');
  </script>
  ```

# 表情插件

`jquery-emoji`

`address： http://eshengsky.github.io/jQuery-emoji/ `


































































































































































































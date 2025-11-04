const express = require('express');
const path = require('path'); // <<< 这里是修正的地方
const app = express();

// 定义端口，优先使用环境变量，否则默认为 3000
const PORT = process.env.PORT || 3000;

// 设置静态文件目录，所有在 public 文件夹下的文件都可以通过 URL 直接访问
app.use(express.static(path.join(__dirname, 'public')));

// 根路由，当用户访问 http://localhost:3000/ 时，发送 index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// 启动服务器
app.listen(PORT, () => {
    console.log(`服务器已启动，正在监听端口 ${PORT}`);
    console.log(`请在浏览器中打开 http://localhost:${PORT}`);
});
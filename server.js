const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Раздача статических файлов
app.use(express.static(path.join(__dirname, '.')));

// API маршруты
app.post('/login', (req, res) => {
    const { email, password } = req.body;
    console.log('Вход:', email);
    res.json({ 
        success: true, 
        name: email.split('@')[0] || 'Пользователь' 
    });
});

app.post('/register', (req, res) => {
    const { name, email, password } = req.body;
    console.log('Регистрация:', name, email);
    res.json({ 
        success: true, 
        message: 'Регистрация успешна!',
        user: { name, email }
    });
});

app.post('/order', (req, res) => {
    const { name, phone, comment, items, total } = req.body;
    console.log('Новый заказ:', { name, phone, total });
    res.json({
        success: true,
        message: 'Заказ оформлен!',
        orderId: Math.floor(Math.random() * 10000)
    });
});

// Все остальные GET запросы → index.html
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Сервер запущен на порту ${PORT}`);
});
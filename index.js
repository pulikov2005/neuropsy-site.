const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Главная страница
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Проверка работы сервера
app.get('/health', (req, res) => {
    res.status(200).send('OK');
});

// Запуск
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Нейро-пси запущен на порту ${PORT}`);
});

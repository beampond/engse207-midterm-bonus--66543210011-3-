const express = require('express');
const studentRoutes = require('./src/presentation/routes/studentRoutes');
const corsMiddleware = require('./src/presentation/middlewares/cors');
const errorHandler = require('./src/presentation/middlewares/errorHandler');

const app = express();

// CORS ต้องมาก่อน
app.use(corsMiddleware);
app.use(express.json());

// ❌ ห้าม serve frontend
// app.use(express.static('public'));

app.use('/api/students', studentRoutes);

// error handler ต้องอยู่ล่างสุด
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});

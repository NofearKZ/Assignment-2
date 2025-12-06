require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');

const db = require('./models');

const customerRoutes = require('./routes/customers');
const employeeRoutes = require('./routes/employees');
const productRoutes = require('./routes/products');
const orderRoutes = require('./routes/orders');

const app = express();

app.use(cors());
app.use(express.json());


app.use(express.static(path.join(__dirname, 'frontend')));
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'frontend', 'index.html'));
});

app.use('/api/customers', customerRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

const PORT = process.env.PORT || 3000;

(async () => {
    try {
        await db.sequelize.authenticate();
        console.log('DB connected');
        await db.sequelize.sync({ alter: true });
        console.log('Models synced');
        app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
    } catch (err) {
        console.error('Unable to start server', err);
    }
})();

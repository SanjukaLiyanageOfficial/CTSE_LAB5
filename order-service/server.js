const express = require('express');

const app = express();
app.use(express.json());

const PORT = 8082;

// In-memory array
let orders = [
    { id: 1, item_id: 1, quantity: 2, status: 'pending' }
];

app.get('/orders', (req, res) => {
    res.json(orders);
});

app.post('/orders', (req, res) => {
    const newOrder = {
        id: orders.length + 1,
        ...req.body
    };
    orders.push(newOrder);
    res.status(201).json(newOrder);
});

app.get('/orders/:id', (req, res) => {
    const order = orders.find(o => o.id === parseInt(req.params.id));
    if (order) {
        res.json(order);
    } else {
        res.status(404).json({ message: 'Order not found' });
    }
});

app.listen(PORT, () => {
    console.log(`Order Service is running on port ${PORT}`);
});

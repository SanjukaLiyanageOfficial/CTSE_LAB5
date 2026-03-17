const express = require('express');

const app = express();
app.use(express.json());

const PORT = 8083;

// In-memory array
let payments = [
    { id: 1, order_id: 1, amount: 9.99, status: 'completed' }
];

app.get('/payments', (req, res) => {
    res.json(payments);
});

app.post('/payments/process', (req, res) => {
    const newPayment = {
        id: payments.length + 1,
        ...req.body,
        status: 'processed'
    };
    payments.push(newPayment);
    res.status(201).json(newPayment);
});

app.get('/payments/:id', (req, res) => {
    const payment = payments.find(p => p.id === parseInt(req.params.id));
    if (payment) {
        res.json(payment);
    } else {
        res.status(404).json({ message: 'Payment not found' });
    }
});

app.listen(PORT, () => {
    console.log(`Payment Service is running on port ${PORT}`);
});

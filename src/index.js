const express = require('express')
const mongoose = require('mongoose')
const app = express()

app.use(express.json());

mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log('Connected to MongoDB')
}).catch(err => console.log("Error in connection",err));

const itemSchema = new mongoose.Schema({
    name: String, date: {type: Date, default: Date.now}
});

const Item = mongoose.model('Item', itemSchema);

app.post('/items', async (req, res) => {
    try {
        const newItem = new Item({name: req.body.name})
        const savedItem = await newItem.save();
        res.json(savedItem);
    } catch (err) {
        console.error("Error saving item:", err.message);
        res.status(500).send({error: err.message});
    }
})

app.get('/items', async (req, res) => {
    try {
        const items = await Item.find();
        res.json(items);
    }
    catch (err) {
        console.error("error fetching items:", err.message);
        res.status(500).send({error: err.message});
    }
})

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
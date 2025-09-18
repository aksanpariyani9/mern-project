

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 5001;
const MONGO_URI = 'mongodb://localhost:27017/plegacy';

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, '..', 'admin', 'uploads')));

mongoose.connect(MONGO_URI)
  .then(() => console.log('Client Server: MongoDB connected successfully'))
  .catch(err => console.error('Client Server: MongoDB connection error:', err));


const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
}, { timestamps: true });
const User = mongoose.model('User', userSchema);

const categorySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  description: { type: String },

  imageUrl: { type: String },
}, { timestamps: true });
const Category = mongoose.model('Category', categorySchema);

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  vintageEra: { type: String },
  material: { type: String },
  condition: { type: String },
  imageUrl: { type: String },
  stock: { type: Number, default: 0 },
}, { timestamps: true });
const Product = mongoose.model('Product', productSchema);



app.post('/api/client/register', async (req, res) => {
  const { username, email, password } = req.body;

  try {
    const userExists = await User.findOne({ $or: [{ email }, { username }] });
    if (userExists) {
      return res.status(400).json({ message: 'User with this email or username already exists' });
    }

    const newUser = new User({ username, email, password });
    await newUser.save();

    res.status(201).json({
      _id: newUser._id,
      username: newUser.username,
      email: newUser.email,
      message: 'Client registered successfully.'
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post('/api/client/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user || user.password !== password) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    res.json({
      _id: user._id,
      username: user.username,
      email: user.email,
      message: 'Client login successful'
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


app.get('/api/client/products', async (req, res) => {
  try {
    const products = await Product.find({}).populate('category', 'name');
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


app.get('/api/client/products/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('category', 'name description');
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
app.get('/api/client/products', async (req, res) => {
  const { categoryId } = req.query; 

  let filter = {};
  if (categoryId) {
    filter.category = categoryId;
  }

  try {
    const products = await Product.find(filter).populate('category', 'name');
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
app.get('/api/client/categories', async (req, res) => {
  try {
    const categories = await Category.find({});
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


app.get('/api/client/categories/:id', async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }
    res.json(category);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.use((req, res, next) => {
  res.status(404).json({ message: 'Client Server: Route Not Found' });
});


app.listen(PORT, () => {
  console.log(`Client Server running on port ${PORT}`);
});
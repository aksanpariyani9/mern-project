
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const multer = require('multer');
const path = require('path');
const fs = require('fs'); 

const app = express();
const PORT = 5000; 
const MONGO_URI = 'mongodb://localhost:27017/plegacy';



app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));



const storage = multer.diskStorage({
  destination: function (req, file, cb) {

    const uploadDir = 'uploads/';
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir);
    }
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage: storage });



mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB connected successfully'))
  .catch(err => console.error('MongoDB connection error:', err));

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



app.post('/api/users/register', async (req, res) => {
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
      message: 'User registered successfully.'
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post('/api/users/login', async (req, res) => {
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
      message: 'Login successful'
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.get('/api/users', async (req, res) => {
  try {
    const users = await User.find({}).select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


app.delete('/api/users/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    await user.deleteOne();
    res.json({ message: 'User removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


app.post('/api/categories', upload.single('image'), async (req, res) => {

  const { name, description } = req.body;
  const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;

  if (!name || !description || !req.file) {
    return res.status(400).json({ message: 'Missing required fields or image.' });
  }

  try {
      const newCategory = new Category({ name, description, imageUrl });
      const savedCategory = await newCategory.save();
      res.status(201).json(savedCategory);

  } catch (error) {
      res.status(400).json({ message: error.message });
  }
});


app.get('/api/categories', async (req, res) => {
  try {
    const categories = await Category.find({});
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.get('/api/categories/:id', async (req, res) => {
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

app.put('/api/categories/:id', async (req, res) => {
  const { name, description } = req.body;

  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    category.name = name || category.name;
    category.description = description || category.description;

    const updatedCategory = await category.save();
    res.json(updatedCategory);

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});


app.delete('/api/categories/:id', async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    const productsInCategory = await Product.countDocuments({ category: category._id });
    if (productsInCategory > 0) {
      return res.status(400).json({
        message: 'Cannot delete category while products are linked to it. Please reassign or delete products first.'
      });
    }

    await category.deleteOne();
    res.json({ message: 'Category removed' });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


app.post('/api/products', upload.single('image'), async (req, res) => {
  const { name, description, price, category, vintageEra, material, condition, stock } = req.body;
  const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;

  if (!req.file) {
    return res.status(400).json({ message: 'No image file uploaded' });
  }

  try {

    const existingCategory = await Category.findById(category);
    if (!existingCategory) {
      if (req.file) {
        fs.unlink(req.file.path, (err) => {
          if (err) console.error("Failed to delete orphaned image file:", err);
        });
      }
      return res.status(404).json({ message: 'Category not found with the provided ID' });
    }

    const newProduct = new Product({
      name, description, price, category, vintageEra, material, condition, stock, imageUrl
    });

    const savedProduct = await newProduct.save();
    res.status(201).json(savedProduct);

  } catch (error) {
    if (req.file) {
      fs.unlink(req.file.path, (err) => {
        if (err) console.error("Failed to delete orphaned image file:", err);
      });
    }
    res.status(400).json({ message: error.message });
  }
});

app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find({}).populate('category', 'name'); 
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


app.get('/api/products/:id', async (req, res) => {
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

app.put('/api/products/:id', upload.single('image'), async (req, res) => {
  const { name, description, price, category, vintageEra, material, condition, stock } = req.body;
  let imageUrl;

  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
    
      if (req.file) {
        fs.unlink(req.file.path, (err) => {
          if (err) console.error("Failed to delete orphaned image file:", err);
        });
      }
      return res.status(404).json({ message: 'Product not found' });
    }

   
    if (req.file) {
     
      if (product.imageUrl) {
        const oldImagePath = path.join(__dirname, product.imageUrl);
        fs.unlink(oldImagePath, (err) => {
          if (err) console.error("Failed to delete old image file:", err);
        });
      }
      imageUrl = `/uploads/${req.file.filename}`;
    } else {
     
      imageUrl = req.body.imageUrl !== undefined ? req.body.imageUrl : product.imageUrl;
    }

    
    if (category && category !== product.category.toString()) {
      const existingCategory = await Category.findById(category);
      if (!existingCategory) {
       
        if (req.file) {
          fs.unlink(req.file.path, (err) => {
            if (err) console.error("Failed to delete orphaned image file due to invalid category:", err);
          });
        }
        return res.status(404).json({ message: 'Category not found with the provided ID' });
      }
    }


    product.name = name || product.name;
    product.description = description || product.description;
    product.price = price || product.price;
    product.category = category || product.category;
    product.vintageEra = vintageEra || product.vintageEra;
    product.material = material || product.material;
    product.condition = condition || product.condition;
    product.stock = stock !== undefined ? stock : product.stock;
    if (imageUrl !== undefined) product.imageUrl = imageUrl;

    const updatedProduct = await product.save();
    res.json(updatedProduct);

  } catch (error) {
    
    if (req.file) {
      fs.unlink(req.file.path, (err) => {
        if (err) console.error("Failed to delete orphaned image file on update error:", err);
      });
    }
    res.status(400).json({ message: error.message });
  }
});


app.delete('/api/products/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }


    if (product.imageUrl) {
      const imagePath = path.join(__dirname, product.imageUrl);
      fs.unlink(imagePath, (err) => {
        if (err) console.error("Failed to delete product image file:", err);
      });
    }

    await product.deleteOne();
    res.json({ message: 'Product removed' });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});



app.use((req, res, next) => {
  res.status(404).json({ message: 'Route Not Found' });
});


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
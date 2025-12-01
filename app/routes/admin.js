const express = require('express');
const router = express.Router();
const CategoryController = require('../controllers/admin/CategoryController');
const ProductController = require('../controllers/admin/ProductController');
const upload = require('../middlewares/multer');
const { validateCategory, validateProduct } = require('../middlewares/validation');

// Models for dashboard stats
const Category = require('../models/Category');
const Product = require('../models/Product');

// optional: basic auth middleware placeholder
// const requireAdmin = (req, res, next) => { next(); };

router.get('/', (req, res) => res.redirect('/admin/dashboard'));

// Dashboard with stats
router.get('/dashboard', async (req, res) => {
  try {
    const categoryCount = await Category.countDocuments({ isDeleted: false });
    const productCount = await Product.countDocuments({ isDeleted: false });

    res.render('admin/dashboard', { 
      title: "Admin Dashboard",
      categoryCount,
      productCount
    });
  } catch (err) {
    console.error("Dashboard Error:", err);
    req.flash('error', 'Unable to load dashboard stats');
    res.render('admin/dashboard', { 
      title: "Admin Dashboard",
      categoryCount: 0,
      productCount: 0
    });
  }
});

// Categories
router.get('/categories', CategoryController.index.bind(CategoryController));
router.get('/categories/create', CategoryController.create.bind(CategoryController));
router.post('/categories', validateCategory, CategoryController.store.bind(CategoryController));
router.get('/categories/:id/edit', CategoryController.edit.bind(CategoryController));
router.put('/categories/:id', validateCategory, CategoryController.update.bind(CategoryController));
router.delete('/categories/:id', CategoryController.destroy.bind(CategoryController));

// Products
router.get('/products', ProductController.index.bind(ProductController));
router.get('/products/create', ProductController.create.bind(ProductController));
router.post(
  '/products',
  upload.array('images', 5),
  validateProduct,
  ProductController.store.bind(ProductController)
);
router.get('/products/:id/edit', ProductController.edit.bind(ProductController));
router.post(
  '/products/:id',
  upload.array('images', 5),
  validateProduct,
  ProductController.update.bind(ProductController)
);
router.delete('/products/:id', ProductController.destroy.bind(ProductController));
router.post('/products/:id/images/:imgIndex/remove', ProductController.removeImage.bind(ProductController));

module.exports = router;

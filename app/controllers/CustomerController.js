const Product = require('../models/Product');
const Category = require('../models/Category');

class CustomerController {
  async index(req, res) {
    const { q, category } = req.query;
    const filter = { isDeleted: false };
    if (category) filter.category = category;
    if (q) filter.name = { $regex: q, $options: 'i' };

    const products = await Product.find(filter).populate('category').sort({ createdAt: -1 });
    const categories = await Category.find({ isDeleted: false });
    res.render('customer/index', { products, categories, q, category });
  }

  async show(req, res) {
    const product = await Product.findOne({ _id: req.params.id, isDeleted: false }).populate('category');
    if (!product) {
      req.flash('error', 'Product not found');
      return res.redirect('/');
    }
    res.render('customer/product', { product });
  }
}

module.exports = new CustomerController();

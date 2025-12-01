const Product = require('../../models/Product');
const Category = require('../../models/Category');
const fs = require('fs');
const { getDbPath, getUploadPath } = require('../../utils/fileHelper');

class ProductController {
  // List products
  async index(req, res) {
    const products = await Product.find({ isDeleted: false })
      .populate('category')
      .sort({ createdAt: -1 });
    res.render('admin/products/index', { products });
  }

  // Create product form
  async create(req, res) {
    const categories = await Category.find({ isDeleted: false });
    res.render('admin/products/create', { categories });
  }

  // Store product
  async store(req, res) {
    try {
      const { name, slug, description, price, category } = req.body;
      const images = (req.files || []).map(f => getDbPath(f.path));

      await Product.create({ name, slug, description, price, category, images });
      req.flash('success', 'Product created');
      res.redirect('/admin/products');
    } catch (err) {
      console.error("Store Error:", err);
      req.flash('error', err.message);
      res.redirect('back');
    }
  }

  // Edit product form
  async edit(req, res) {
    const product = await Product.findById(req.params.id);
    const categories = await Category.find({ isDeleted: false });

    if (!product) {
      req.flash('error', 'Product not found');
      return res.redirect('/admin/products');
    }

    res.render('admin/products/edit', { product, categories });
  }

  // Update product
async update(req, res) {
  try {
    console.log("Files uploaded:", req.files); // Debug

    const { name, slug, description, price, category } = req.body;
    const product = await Product.findById(req.params.id);

    if (!product) {
      req.flash('error', 'Product not found');
      return res.redirect('/admin/products');
    }

    // New uploaded images
    const newImages = (req.files || []).map(f => getDbPath(f.path));

    if (newImages.length > 0) {
      // ❌ Delete old files from disk
      for (const img of product.images) {
        const filePath = getUploadPath(img);
        if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
      }
      // ✅ Replace with new
      product.images = newImages;
    }

    // Update product fields
    product.name = name;
    product.slug = slug;
    product.description = description;
    product.price = parseFloat(price) || 0;
    product.category = category;

    await product.save();
    req.flash('success', 'Product updated');
    res.redirect('/admin/products');
  } catch (err) {
    console.error("Update Error:", err);
    req.flash('error', err.message);
    res.redirect('back');
  }
}



  // Soft delete product + remove images
  async destroy(req, res) {
    try {
      const product = await Product.findById(req.params.id);

      if (!product) {
        req.flash('error', 'Product not found');
        return res.redirect('/admin/products');
      }

      // Remove product images from disk
      for (const img of product.images) {
        const filePath = getUploadPath(img);
        if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
      }

      // Soft delete product
      product.isDeleted = true;
      product.deletedAt = new Date();
      await product.save();

      req.flash('success', 'Product deleted (soft, images removed)');
      res.redirect('/admin/products');
    } catch (err) {
      console.error("Delete Error:", err);
      req.flash('error', err.message);
      res.redirect('/admin/products');
    }
  }

  // Remove a single image
  async removeImage(req, res) {
    try {
      const { id, imgIndex } = req.params;
      const product = await Product.findById(id);

      if (!product) {
        req.flash('error', 'Not found');
        return res.redirect('back');
      }

      const idx = parseInt(imgIndex, 10);
      if (!Number.isInteger(idx) || idx < 0 || idx >= product.images.length) {
        req.flash('error', 'Invalid image index');
        return res.redirect('back');
      }

      // Remove file from disk
      const img = product.images[idx];
      const filePath = getUploadPath(img);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

      // Remove from DB
      product.images.splice(idx, 1);
      await product.save();

      req.flash('success', 'Image removed');
      res.redirect('back');
    } catch (err) {
      console.error("Remove Image Error:", err);
      req.flash('error', err.message);
      res.redirect('back');
    }
  }
}

module.exports = new ProductController();

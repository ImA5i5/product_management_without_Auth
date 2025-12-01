const Category = require('../../models/Category');

class CategoryController {
  // list
  async index(req, res) {
    const categories = await Category.find({ isDeleted: false }).sort({ createdAt: -1 });
    res.render('admin/categories/index', { categories });
  }

  // create form
  async create(req, res) {
    res.render('admin/categories/create');
  }

  // store
  async store(req, res) {
    try {
      const { name, slug, description } = req.body;
      await Category.create({ name, slug, description });
      req.flash('success', 'Category created');
      res.redirect('/admin/categories');
    } catch (err) {
      req.flash('error', err.message);
      res.redirect('/admin/categories/create');
    }
  }

  // edit form
  async edit(req, res) {
    const cat = await Category.findById(req.params.id);
    if (!cat) {
      req.flash('error', 'Category not found');
      return res.redirect('/admin/categories');
    }
    res.render('admin/categories/edit', { cat });
  }

  // update
  async update(req, res) {
    try {
      const { name, slug, description } = req.body;
      await Category.findByIdAndUpdate(req.params.id, { name, slug, description });
      req.flash('success', 'Category updated');
      res.redirect('/admin/categories');
    } catch (err) {
      req.flash('error', err.message);
      res.redirect('back');
    }
  }

  // soft delete
  async destroy(req, res) {
    await Category.findByIdAndUpdate(req.params.id, { isDeleted: true, deletedAt: new Date() });
    req.flash('success', 'Category deleted (soft)');
    res.redirect('/admin/categories');
  }
}

module.exports = new CategoryController();

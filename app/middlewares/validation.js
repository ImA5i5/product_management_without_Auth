const Joi = require('joi');

exports.validateCategory = (req, res, next) => {
  const schema = Joi.object({
    name: Joi.string().min(2).max(100).required(),
    slug: Joi.string().min(2).max(100).required(),
    description: Joi.string().allow('', null)
  });
  const { error } = schema.validate(req.body);
  if (error) {
    req.flash('error', error.details.map(d => d.message).join(', '));
    return res.redirect('back');
  }
  next();
};

exports.validateProduct = (req, res, next) => {
  const schema = Joi.object({
    name: Joi.string().min(2).max(150).required(),
    slug: Joi.string().min(2).max(150).required(),
    description: Joi.string().allow('', null),
    price: Joi.number().min(0).required(),
    category: Joi.string().required()
  });
  const { error } = schema.validate(req.body);
  if (error) {
    req.flash('error', error.details.map(d => d.message).join(', '));
    return res.redirect('back');
  }
  next();
};

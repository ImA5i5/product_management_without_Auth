module.exports = function(req, res, next) {
  res.locals.messages = {
    success: req.flash('success'),
    error: req.flash('error')
  };
  next();
};

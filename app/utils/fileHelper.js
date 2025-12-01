const path = require('path');

// Generate DB-friendly path like "/uploads/filename.jpg"
function getDbPath(filePath) {
  return `/uploads/${path.basename(filePath)}`;
}

// Get absolute path to file inside uploads folder
function getUploadPath(fileUrl) {
  return path.join(__dirname, '..', 'uploads', path.basename(fileUrl));
}

module.exports = {
  getDbPath,
  getUploadPath
};

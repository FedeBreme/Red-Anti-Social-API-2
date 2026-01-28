//Carga de archivos
const multer = require('multer');
const uploadMiddleware = multer({ storage: multer.memoryStorage() });
module.exports = {
    multer,
    uploadMiddleware
}
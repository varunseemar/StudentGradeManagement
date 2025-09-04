const multer = require('multer');
const fs = require('fs');

if(!fs.existsSync('uploads')){
  fs.mkdirSync('uploads');
}

const storage = multer.diskStorage({
  destination:(req, file, cb) => cb(null, 'uploads/'),
  filename:(req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});

const uploadMiddleware = multer({
  storage,
  fileFilter:(req, file, cb) =>{
    if(
      file.mimetype === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' ||
      file.mimetype === 'text/csv' ||
      file.originalname.endsWith('.xlsx') ||
      file.originalname.endsWith('.csv')
    )
    {
      cb(null, true);
    } 
    else{
      cb(new Error('Only Excel(.xlsx) and CSV files are allowed!'), false);
    }
  }
});

module.exports = uploadMiddleware;
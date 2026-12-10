import multer from 'multer';
import fs from 'fs';

let storage = multer.diskStorage({
  destination: (req, file, cb) => {
    fs.mkdirSync('./public', { recursive: true });
    cb(null, './public');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

export let upload = multer({ storage });

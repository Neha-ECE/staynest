
const express = require('express');
const { isLoggedIn } = require('../middleware/user');
const router = express.Router();

const multer = require('multer');
const upload = multer({ dest: './tmp' });

const {
    register,
    login,
    logout,
    googleLogin,
    uploadPicture,
    updateUserDetails,
} = require('../controllers/userController');

router.route('/register').post(register);

router.route('/login').post(login);

router.route('/google/auth').post(googleLogin);

router.route('/update-picture').post(
    isLoggedIn,
    upload.single('picture'),
    uploadPicture
);

router.route('/update-user').put(isLoggedIn, updateUserDetails);

router.route('/logout').get(logout);

module.exports = router;

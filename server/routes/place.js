
const express = require('express');
const router = express.Router();

const { isLoggedIn } = require("../middleware/user");

const {
    addPlace,
    getPlaces,
    updatePlace,
    deletePlace,
    singlePlace,
    userPlaces,
    searchPlaces
} = require('../controllers/placeController');

router.route('/').get(getPlaces);

// Protected routes (user must be logged in)
router.route('/add-place').post(isLoggedIn, addPlace);

router.route('/user-places').get(isLoggedIn, userPlaces);

//router.route('/update-place/').put(isLoggedIn, updatePlace);

// Not protected routes but sequence should not be interfered with
router.route('/update-place/:id').put(isLoggedIn, updatePlace);

router.route('/delete-place/:id').delete(isLoggedIn, deletePlace);

router.route('/search/:key').get(searchPlaces);
router.route('/:id').get(singlePlace);

module.exports = router;

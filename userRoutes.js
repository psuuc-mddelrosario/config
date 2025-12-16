const express = require('express');
const router = express.Router();
const requireLogin = require('../middleware/requireLogin');
const {registerPage, register, login,loginPage,logout, index, add,
    update, remove
} = require('../controllers/userController');


router.get('/register', registerPage);
router.post('/register', register);

router.get('/login', loginPage);
router.post('/login', login);

router.get('/logout', logout);

router.get('/dashboard', requireLogin, (req, res) => {
    res.render('dashboard');
});

router.use('/students', requireLogin)
router.get('/students', index);
router.post('/students',  add);
router.post('/students/edit/:id', update);
router.post('/students/delete/:id', remove );

module.exports = router;

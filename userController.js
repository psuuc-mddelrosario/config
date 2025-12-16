const User = require('../model/User');
const bcrypt = require('bcrypt');
const Student = require('../model/Student')

exports.registerPage = (req, res) => res.render('register');
exports.loginPage = (req, res) => res.render('login');

exports.register = async (req, res) => {
  const { username, password } = req.body;
  const existingUser = await User.findOne({ username });
  if (existingUser) {
    return res.status(400).send("Username already exists");
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  await new User({
    username,
    password: hashedPassword
  }).save();

  res.redirect('/login');
};

exports.login = async (req, res) => {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user) return res.send('Username not found');

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.send('Incorrect password');

    req.session.userId = user._id;
    res.redirect('/dashboard'); 
};

exports.logout = (req, res) => {
    req.session.destroy(() => res.redirect('/login'));
};


exports.index = async (req, res) => {
    const students = await Student.find();
    res.render('students', { students });
};

exports.add = async (req, res) => {
    await Student.create(req.body);
    res.redirect('/students');
};

exports.update = async (req, res) => {
    await Student.findByIdAndUpdate(req.params.id, req.body);
    res.redirect('/students');
};

exports.remove = async (req, res) => {
    await Student.findByIdAndDelete(req.params.id);
    res.redirect('/students');
};

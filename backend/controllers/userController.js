const userService = require('../services/userService');

exports.listUsers = async (req, res) => {
  try {
    const users = await userService.getAllUsers();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
};

exports.addUser = async (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) return res.status(400).json({ error: 'Name and email required' });
  try {
    const user = await userService.createUser(name, email);
    res.status(201).json(user);
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
};

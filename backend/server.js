
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const userController = require('./controllers/userController');
const validateUser = require('./utils/validateUser');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const port = 3001;

app.use(cors());
app.use(bodyParser.json());

// Routes
app.get('/api/users', userController.listUsers);
app.post('/api/users', validateUser, userController.addUser);

// Error handling middleware
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const userRoutes = require('../server/routes/UserRoutes');

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/users', userRoutes);

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/crud_mern', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

const PORT = 3001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

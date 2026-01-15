const express = require("express");
const connectDB = require("./config/DB");
const dotenv = require('dotenv');

dotenv.config();

const app = express();


app.use(express.json());

// COnnect
connectDB();


// ROutes
app.use('/api/users', userRoutes);
app.use('/api/bookings', bookingRoutes);

// Error handling middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log("server running on port ${PORT}"));





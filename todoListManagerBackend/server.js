const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const authRoute = require("./route/authRoutes");

const taskRoute = require("./route/taskRoute");

const connectMongoDB = require("./config/db");
const dotenv = require("dotenv");
dotenv.config();

const app = express();
app.use(express.json());
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,}));
app.use(cookieParser());
app.use(authRoute);
app.use(taskRoute);

connectMongoDB(process.env.MONGO_URI);

app.listen(5000, () => {
  console.log("server is running");
});

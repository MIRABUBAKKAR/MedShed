// Import the necessary modules using ES module syntax
import express from "express"; // Import express
import cors from "cors"; // Import cors
import connectDB from "./config/mongodb.js";
import "dotenv/config";
import connectCloudinary from "./config/cloudinary.js";
import adminRouter from "./routes/adminRoute.js";
import doctorRouter from "./routes/doctorRoute.js";
import userRouter from "./routes/userRoute.js";

//App config
const app = express();
const port = process.env.PORT || 4000;
connectDB()
connectCloudinary()
// Middlewares
app.use(express.json());
app.use(cors());

// API endpoint
app.use('/api/admin', adminRouter)
app.use('/api/doctor', doctorRouter)
app.use('/api/user', userRouter)

// localhost:4000/api/admin/add-doctor
app.get("/", (req, res) => {
    res.send("API Working Successfully");
});

// Global error handler
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ message: "Internal Server Error" });
});

// Start the server
app.listen(port, () => {
    console.log(`Server started on port ${port}`);
});

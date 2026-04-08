import express  from "express"
import cors from 'cors'
import { connectDB } from "./config/db.js"
import userRouter from "./routes/userRoute.js"
import foodRouter from "./routes/foodRoute.js"
import 'dotenv/config'
import cartRouter from "./routes/cartRoute.js"
import orderRouter from "./routes/orderRoute.js"

// app config
const app = express()
const port = process.env.PORT || 4000;


// middlewares
app.use(express.json())
app.use(cors())

// db connection
import foodModel from './models/foodModel.js';
connectDB().then(async () => {
    try {
        const count = await foodModel.countDocuments();
        if(count === 0) {
            await foodModel.insertMany([
                { name: "Dummy Tasty Pizza", description: "A delicious dummy pizza", price: 15, category: "Pizza", image: "food_1.png" },
                { name: "Dummy Healthy Salad", description: "Fresh mixed dummy salad", price: 10, category: "Salad", image: "food_2.png" }
            ]);
            console.log("Dummy data inserted.");
        }
    } catch (e) {
        console.error("Failed to insert dummy data:", e);
    }
});

// api endpoints
app.use("/api/user", userRouter)
app.use("/api/food", foodRouter)
app.use("/images",express.static('uploads'))
app.use("/api/cart", cartRouter)
app.use("/api/order",orderRouter)

app.get("/", (req, res) => {
    res.send("API Working")
  });

app.listen(port, () => console.log(`Server started on http://localhost:${port}`))
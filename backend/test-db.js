import { connectDB } from './config/db.js';
import foodModel from './models/foodModel.js';

async function test() {
    await connectDB();
    try {
        const list = await foodModel.find({});
        console.log("SUCCESS:", list);
    } catch (e) {
        console.log("ERR:", e);
    }
    process.exit(0);
}
test();

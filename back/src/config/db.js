import mongoose from "mongoose";
export const connectDB = async () => {
    try {
        const connect = await mongoose.connect(process.env.MONGO_URL);
        return connect;
    }
    catch (error) {
        console.error(error);
        process.exit(1);
    }
};
//# sourceMappingURL=db.js.map
import mongoose from "mongoose";

export const connectDB = async(): Promise<void> => {
    const uri = process.env.MONGODB_URI;
        if(!uri) 
            throw new Error("MONGODB_URI is missing in environment variables");
    try {
        await mongoose.connect(uri)
        console.log(" mongoDB connection successful!");
         // Xử lý đóng kết nối an toàn khi tắt app (vd: nhấn Ctrl+C)
         process.on("SIGINT",async() => {
            await disconnectDB();
            process.exit(0);
         })
    } catch (error) {
           throw new Error(`❌ Failed to connect to MongoDB: ${error}`);
    }
}
//Hàm ngắt kết nối Database (disconnectDB)
export const disconnectDB = async (): Promise<void> => {
  try {
    await mongoose.disconnect();
    console.log("🛑 MongoDB disconnected");
  } catch (error) {
    console.error("Failed to disconnect MongoDB:", error);
  }
};
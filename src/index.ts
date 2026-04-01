import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from './config/db';
import swaggerUi from "swagger-ui-express";
import swaggerSpec from './config/swagger';
import authRoutes from  './routes/authRoutes';
import morgan from "morgan";
import cors from 'cors';
// 1. Load biến môi trường ngay dòng đầu tiên
dotenv.config();

const app = express();
// Lấy port từ .env, nếu không có thì mặc định dùng 3000
const port = process.env.PORT || 3000; 

// 2. Tạo một hàm bất đồng bộ để quản lý luồng khởi động
const startServer = async () => {
  try {
    // BƯỚC A: Chờ kết nối Database thành công
    await connectDB();
    
    app.use(express.json());
     app.use(morgan("dev"));
     app.use(cors())
    app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
    app.use('/api/auth',authRoutes)
   app.get('/',(req,res) => {
    res.send(
      {message:
      "hello panda"}
    )
   })
    // BƯỚC B: Chỉ khi Bước A xong, mới bắt đầu mở cổng Server
    app.listen(port, () => {
      console.log(`🚀 Server is running at http://localhost:${port}`);
    });

  } catch (error) {
    // Nếu Database lỗi ngay từ đầu, log ra và TẮT LUÔN SERVER
    console.error("❌ Failed to start server due to Database connection issue:");
    console.error(error);
    process.exit(1); 
  }
};

// 3. Gọi hàm khởi động
startServer();
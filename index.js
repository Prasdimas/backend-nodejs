import express from 'express';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import db from './config/Database.js';
import { Users, History } from './models/index.js'; 
import swaggerDocs from "./docs/swagger.js"; 
import router from './routes/index.js';
dotenv.config();


const app = express();
app.use(cors({ credentials: true, origin: ['http://localhost:3000','*'] }));
const startServer = async () => {
  try {
    await db.authenticate();
    await db.sync(); 
    console.log('Database Connected...');
  } catch (error) {
    console.error(error);
  }
  app.use(cookieParser());
  app.use(express.json());
  app.use(router);

swaggerDocs(app);
  app.listen(5000, () => console.log('Server running at port 5000'));
};

startServer();

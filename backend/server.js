import dotenv from 'dotenv';
dotenv.config();
import express from 'express'
import cors from 'cors';
import db from "./dbConfig/db.js";
import userRouter from "./routes/userRoute.js";
import productsRouter from './routes/productsRoute.js';
import cartRouter from './routes/cartRoute.js';
import chatRouter from './routes/chatRouter.js'




// configraton
const app = express();




// middleware
app.use(cors());
app.use(express.json());

//API EndPoint
app.use("/api/user", userRouter);
app.use('/api/products',productsRouter)
app.use('/api/orders',cartRouter)
app.use('/api/chatbot',chatRouter)


app.get('/',(req,res)=>{
res.send("api is working")
})



// Start server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

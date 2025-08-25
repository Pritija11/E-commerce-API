import express from 'express'
import mongoose from 'mongoose';
import bodyParser from 'express'
import userRouter from './Routes/user.js';
import productRouter from './Routes/product.js';
import cartRouter from './Routes/cart.js';
import {config} from 'dotenv';

// Load environment variables

const app = express();

app.use(bodyParser.json())


// .evn setup
config({ path: ".env" });

// register routes
app.use('/api/user', userRouter);

// product routes
app.use('/api/product', productRouter);


// cart routes
app.use('/api/cart', cartRouter);

// MongoDB connection using environment variables
mongoose
  .connect(process.env.MONGO_URI, {
    dbName: "NodeJs_Mastery_Course_E_Commerce_API",
  })
  .then(() => console.log("MongoDb Connected..!"))
  .catch((err) => console.log(err));



const port = 3000;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
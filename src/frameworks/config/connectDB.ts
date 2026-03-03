import mongoose from 'mongoose'

export const connectDB = async () => {
     try {
          const mongoURL = process.env.MONGODB_URL;
          if (!mongoURL) {
               throw new Error('MONGODB_URL is not defined in environment variables');
          }
          await mongoose.connect(mongoURL)
          console.log("Database connected");

     } catch (error) {
          console.error('An error occurred while connecting the mongoDB:', error);
     }
}
export default connectDB
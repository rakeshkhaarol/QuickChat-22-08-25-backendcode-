import mongoose from "mongoose";

// function to connect mongodb database
export const connectDB = async () => {
  try {
    await mongoose.connect(`${process.env.MONGODB_URI}/chat-app`);

    mongoose.connection.on("connected", () => {
      console.log("✅ MongoDB connected successfully");
    });

    mongoose.connection.on("error", (err) => {
      console.error("❌ MongoDB connection error:", err);
    });
  } catch (err) {
    console.error("❌ Error while connecting MongoDB:", err);
    process.exit(1);
  }
};



// import mongoose from "mongoose";

// //function to the connect mongodb database 
// export const connectDB = async () => {
// try{
//     mongoose.connection.on('connected',()=>{console.log("connected")})
// await mongoose.connection(`${process.env.MONGODB_URI}/chat-app`)
// }catch(err){
// console.log(err)
// }
// }
import mongoose from "mongoose";

const connectDb = async () => {
  mongoose.connection.on("connected", () => console.log("Database connected"));
  await mongoose.connect(`mongodb+srv://sudarshanshinde3999:lS1ROTr9r9DRzqyK@cluster0.ghbw0gt.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`);
};

export default connectDb;

import chalk from "chalk";
import mongoose from "mongoose";

export let connectDB = async () => {
  try {
    let mongoUri = process.env.MONGO_URI

    if (!mongoUri) {
      console.error(chalk.red.bold("MONGO_URI is not defined in environment variables"))
      return
    }

    await mongoose.connect(process.env.MONGO_URI, {
      dbName: "HealthCare_AI"
    })

    console.log(chalk.yellow.bold("MongoDB connected successfully "))
  } catch (error) {
    console.error(chalk.red.bold("DB connection failed:"), error.message)
  }
}
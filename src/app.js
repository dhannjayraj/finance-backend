import express from "express";
import { AppDataSource } from "./config/db.js";
import * as dotenv from "dotenv";
import userRoutes from "./routes/user.routes.js";
import recordRoutes from "./routes/record.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";
import authRoutes from "./routes/auth.routes.js";


dotenv.config();

const app = express();
app.use(express.json());

app.use("/api/users", userRoutes);
app.use("/api/records", recordRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use('/api/auth', authRoutes);

AppDataSource.initialize()
  .then(() => {
    console.log("DB Connected");
  })
  .catch((error) => {
    console.error("DB connection failed:", error.message);
  });

app.get("/", (req, res) => {
  res.send("API Running");
});

app.listen(process.env.PORT || 3000, () => {
  console.log(`Server running on port ${process.env.PORT || 3000}`);
});

import express from "express";
import routes from "./routes";
import cookieParser from "cookie-parser";
import { errorHandler } from "./middleware/errorHandler.middleware";

const app = express();
app.use(cookieParser());

app.use(express.json({ limit: "10mb" }));
app.use("/api/v1", routes);
app.use(errorHandler);
export default app;

import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import { userRoute } from "./modules/user/user.routes";
import { profileRoute } from "./modules/profile/profile.route";
import { authRouter } from "./modules/auth/auth.route";
import logger from "./middlewares/logger";
import cookePerser from "cookie-parser"
import cors from "cors"
import globalErrorHandler from "./middlewares/global.error.handler";
const app: Application = express();

app.use(cookePerser());
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));
app.use(logger);
app.use(cors({
  origin: 'http://localhost:8000',
}));


app.get("/", async (req: Request, res: Response) => {
  res.status(200).json({
    message: "express server",
    data: {},
  });
});

app.use("/api/users", userRoute);
app.use("/api/profile", profileRoute);
app.use("/api/auth", authRouter);
app.use(globalErrorHandler);


export default app;

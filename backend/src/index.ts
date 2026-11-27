import express from "express"
import cors from 'cors'
import cookieParser from "cookie-parser"
import { dbconnect } from "./lib/dbConnect";
import { userRouter } from "./routes/userRouter";
import { compilerRouter } from "./routes/compilerRouter";
import { ENV } from "./lib/env";

const app = express();

app.use(express.json())
app.use(cookieParser())
app.use(cors({
    credentials: true,
    origin: ENV.CLIENT_URL.split(",").map((origin) => origin.trim())
}))

app.use(async (_req, _res, next) => {
    try {
        await dbconnect();
        next();
    } catch (error) {
        next(error);
    }
});

app.use("/compiler", compilerRouter);
app.use("/user", userRouter);

if (require.main === module) {
    dbconnect()
        .then(() => app.listen(ENV.PORT, () => console.log(`Server active on port ${ENV.PORT}`)))
        .catch((error) => console.error("Error starting the server", error));
}

export default app;

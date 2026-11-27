"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const dbConnect_1 = require("./lib/dbConnect");
const userRouter_1 = require("./routes/userRouter");
const compilerRouter_1 = require("./routes/compilerRouter");
const env_1 = require("./lib/env");
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use((0, cookie_parser_1.default)());
app.use((0, cors_1.default)({
    credentials: true,
    origin: env_1.ENV.CLIENT_URL.split(",").map((origin) => origin.trim())
}));
app.use(async (_req, _res, next) => {
    try {
        await (0, dbConnect_1.dbconnect)();
        next();
    }
    catch (error) {
        next(error);
    }
});
app.use("/compiler", compilerRouter_1.compilerRouter);
app.use("/user", userRouter_1.userRouter);
if (require.main === module) {
    (0, dbConnect_1.dbconnect)()
        .then(() => app.listen(env_1.ENV.PORT, () => console.log(`Server active on port ${env_1.ENV.PORT}`)))
        .catch((error) => console.error("Error starting the server", error));
}
exports.default = app;
//# sourceMappingURL=index.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ENV = void 0;
const dotenv_1 = require("dotenv");
(0, dotenv_1.config)({ quiet: true });
const REQUIRED_ENV_VARIABLES = ["MONGO_URL", "JWT_SECRET", "CLIENT_URL"];
const requiredEnv = (key) => {
    if (!process.env[key]) {
        throw new Error(`Missing required environment variable: ${key}`);
    }
    return process.env[key];
};
exports.ENV = {
    PORT: process.env.PORT ?? "4000",
    MONGO_URL: requiredEnv("MONGO_URL"),
    JWT_SECRET: requiredEnv("JWT_SECRET"),
    CLIENT_URL: requiredEnv("CLIENT_URL"),
    NODE_ENV: process.env.NODE_ENV ?? "development"
};
//# sourceMappingURL=env.js.map
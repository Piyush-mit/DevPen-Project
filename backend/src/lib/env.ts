import { config } from "dotenv";

config({ quiet: true });

const REQUIRED_ENV_VARIABLES = ["MONGO_URL", "JWT_SECRET", "CLIENT_URL"] as const;
const requiredEnv = (key: (typeof REQUIRED_ENV_VARIABLES)[number]): string => {
    if (!process.env[key]) {
        throw new Error(`Missing required environment variable: ${key}`);
    }
    return process.env[key];
};

export const ENV = {
    PORT: process.env.PORT ?? "4000",
    MONGO_URL: requiredEnv("MONGO_URL"),
    JWT_SECRET: requiredEnv("JWT_SECRET"),
    CLIENT_URL: requiredEnv("CLIENT_URL"),
    NODE_ENV: process.env.NODE_ENV ?? "development"
}

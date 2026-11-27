"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.dbconnect = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const env_1 = require("./env");
const dbconnect = async () => {
    try {
        if (mongoose_1.default.connection.readyState === 1)
            return;
        await mongoose_1.default.connect(env_1.ENV.MONGO_URL);
        console.log("Connected to database");
    }
    catch (error) {
        console.error("Error connecting to database", error);
        throw error;
    }
};
exports.dbconnect = dbconnect;
//# sourceMappingURL=dbConnect.js.map
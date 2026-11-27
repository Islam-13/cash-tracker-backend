import express from "express";
import { config } from "dotenv";

import initApp from "./src/initApp.js";
import { db_connection } from "./db/connection.js";

config();

const app = express();
const port = process.env.PORT || 3300;

await db_connection();

initApp(app, express);

app.listen(port, () => console.log(`App is running on port ${port}`));

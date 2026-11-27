import cors from "cors";

import AppError from "./utils/appError.js";
import * as router from "./modules/index.routes.js";
import { globalErrorHandler } from "./utils/helpers.js";

export default function initApp(app, express) {
  app.use(cors());

  app.use(express.json());

  app.get("/", (req, res) =>
    res.status(201).json({ message: "Welcome to cash tracker BE." }),
  );

  app.use("/expenses", router.expenseRouters);

  app.use((req, res, next) =>
    next(new AppError(`invalid ${req.originalUrl}`, 404)),
  );

  app.use(globalErrorHandler);
}

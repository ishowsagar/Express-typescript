import express from "express";
import type { Express, Request, Response } from "express";

import cors from "cors";
import { petRouter } from "./routes/petsRoutes.js";
const port = 8000;
// specifying that app would be satifying typeCheck rules of Express type app
const app: Express = express();
// setting middleware function which will execute veryfirstly --> set api cors free
// implying typeCheck on coys by installing pkg - npm i -D @types/cors
app.use(cors());

// handeling router logic in mw fnc
app.use("/pets", petRouter);

// !handeling error when route is undefined for a client request
// more specific response typeCheck --> <{ message : string}>
app.use((req: Request, res: Response<{ message: string }>): void => {
  res.status(404).json({ message: "endpoint route not found!" });
});
//! App running on this port
app.listen(port, (): void => console.log(`Listening on port ${port}`));

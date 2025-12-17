import express from "express";
import { getDataBYQueryParams } from "../controllers/queryParamsController.js";
import { getDataBYPathParams } from "../controllers/pathParamsController.js";
// !Router - routes relative to /pets
export const petRouter = express.Router();
// handles queryParams - /pets?species=dog&adopted=true
petRouter.get("/", getDataBYQueryParams);
// handles PathParams - /pets/:id
petRouter.get("/:id", getDataBYPathParams);

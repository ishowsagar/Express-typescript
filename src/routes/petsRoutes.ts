import express from "express";
import { getDataBYQueryParams } from "../controllers/queryParamsController.js";
import { getDataBYPathParams } from "../controllers/pathParamsController.js";
// typeCheck for router
import type { Router } from "express";

// !Router - routes relative to /pets

export const petRouter: Router = express.Router();

// handles queryParams - /pets?species=dog&adopted=true
petRouter.get("/", getDataBYQueryParams);

// handles PathParams - /pets/:id
petRouter.get("/:id", getDataBYPathParams);

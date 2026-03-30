import { Router } from "express";
import {shortUrlController,redirectUrlController,getAnalyticsController}from "../controller/url.controller.js";


const router = Router()

router.post("/",shortUrlController)
router.get("/:shortId",redirectUrlController)
router.get("/analytics/:shortId",getAnalyticsController)

export default router
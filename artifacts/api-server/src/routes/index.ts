import { Router, type IRouter } from "express";
import healthRouter from "./health";
import politiciansRouter from "./politicians";
import promisesRouter from "./promises";
import compareRouter from "./compare";
import aiRouter from "./ai";

const router: IRouter = Router();

router.use(healthRouter);
router.use(politiciansRouter);
router.use(promisesRouter);
router.use(compareRouter);
router.use(aiRouter);

export default router;

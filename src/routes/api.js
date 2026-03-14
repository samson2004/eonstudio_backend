import express from "express";
import { getStatus } from "../controllers/apicontroller.js";
import {getUsers} from "../controllers/usercontroller.js";
import { livestatus} from "../controllers/livecontroller.js";

const router = express.Router();

router.get('/',livestatus);
router.get('/status', getStatus);
router.get('/users',getUsers)

export default router;
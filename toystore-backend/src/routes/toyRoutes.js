import express from "express";

import {
    getToys,
    getToyById,
    createToy,
    updateToy,
    deleteToy,
} from "../controllers/toyController.js";

import { authenticateToken } from "../middlewares/auth.js";

const router = express.Router();

router.get(
    "/",
    getToys
);
router.get(
    "/:id",
    getToyById
);

router.post(
    "/",
    authenticateToken,
    createToy
);
router.put(
    "/:id",
    authenticateToken,
    updateToy
);
router.delete(
    "/:id",
    authenticateToken,
    deleteToy
);
router.get('/:id', getToyById);

export default router;
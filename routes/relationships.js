import express from "express";
import { getRelationships, addRelationship, deleteRelationship } from "../controllers/relationship.js";

const router = express.Router();

router.get("/", getRelationships);
router.post("/", addRelationship);
router.delete("/", deleteRelationship);

export default router;

// 404 error trying to create the followers button in the profile page. Currently in process of fixing that
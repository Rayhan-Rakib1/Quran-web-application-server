import express from "express";
import { AyatController } from "./ayat.controller";

const router = express.Router();

/**
 * Get all ayahs (flat list)
 */
router.get("/", AyatController.getAllAyahs);

/**
 * Get single ayah by surahNumber + ayahNumber
 * /api/ayahs/2/255
 */
router.get("/:surahNumber/:ayahNumber", AyatController.getSingleAyah);

/**
 * Search ayahs (Arabic / English / Bangla)
 * /api/ayahs/search?q=allah
 */
router.get("/search", AyatController.searchAyahs);

export const AyatRoutes = router;
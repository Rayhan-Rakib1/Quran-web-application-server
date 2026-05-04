import express from "express";
import { SurahController } from "./surah.controller";

const router = express.Router();

router.get("/", SurahController.getAllSurahs); 
// GET /api/surah

router.get("/:id", SurahController.getSingleSurah); 
// GET /api/surah/1

router.get("/search/ayah", SurahController.searchAyahs); 
// GET /api/surah/search/ayah?q=allah

export const SurahRoutes = router;
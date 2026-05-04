import express from "express";
import { SearchController } from "./search.controller";

const router = express.Router();

/**
 * Global ayah search
 * /api/search/ayah?q=allah
 */
router.get("/ayah", SearchController.searchAyahs);

/**
 * Optional: search surah by name
 * /api/search/surah?q=fatiha
 */
router.get("/surah", SearchController.searchSurahs);

export const SearchRoutes = router;
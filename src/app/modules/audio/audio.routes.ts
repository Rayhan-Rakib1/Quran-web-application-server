import express from "express";
import { AudioController } from "./audio.controller";

const router = express.Router();

/**
 * Get full surah audio
 * /api/audio/surah/1
 */
router.get("/surah/:surahNumber", AudioController.getSurahAudio);

/**
 * Get single ayah audio
 * /api/audio/ayah/1/1
 */
router.get("/ayah/:surahNumber/:ayahNumber", AudioController.getAyahAudio);

export const AudioRoutes = router;
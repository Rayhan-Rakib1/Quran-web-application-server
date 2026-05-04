import express from 'express';
import { SurahRoutes } from '../modules/surah/surah.routes';
import { AyatRoutes } from '../modules/ayat/ayat.routes';
import { SearchRoutes } from '../modules/search/search.routes';
import { AudioRoutes } from '../modules/audio/audio.routes';


const router = express.Router();

const moduleRoutes = [
    {
        path: '/surah',
        route: SurahRoutes
    },
    {
        path: '/ayat',
        route: AyatRoutes
    },
    {
        path: '/search',
        route: SearchRoutes
    },
    {
        path: '/audio',
        route: AudioRoutes
    },
];

moduleRoutes.forEach(route => router.use(route.path, route.route))

export default router;
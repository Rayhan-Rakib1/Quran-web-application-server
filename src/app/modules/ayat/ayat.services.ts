import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "../../data/quran.json");

const quranData = JSON.parse(fs.readFileSync(filePath, "utf-8"));

/**
 * Flatten all ayahs from all surahs
 */
const getAllAyahs = async (options: any) => {
  const { page = 1, limit = 10 } = options;

  let ayahs: any[] = [];

  quranData.forEach((surah: any) => {
    surah.ayahs.forEach((ayah: any) => {
      ayahs.push({
        surahNumber: surah.surahNumber,
        surahName: surah.surahNameEnglish,
        ...ayah,
      });
    });
  });

  const total = ayahs.length;

  const start = (Number(page) - 1) * Number(limit);
  const paginated = ayahs.slice(start, start + Number(limit));

  return {
    meta: {
      page: Number(page),
      limit: Number(limit),
      total,
    },
    data: paginated,
  };
};

/**
 * Get single ayah by surah + ayah number
 */
const getSingleAyah = async (
  surahNumber: number,
  ayahNumber: number
) => {
  const surah = quranData.find(
    (s: any) => s.surahNumber === surahNumber
  );

  if (!surah) {
    throw new Error("Surah not found");
  }

  const ayah = surah.ayahs.find(
    (a: any) => a.ayahNumber === ayahNumber
  );

  if (!ayah) {
    throw new Error("Ayah not found");
  }

  return {
    surahNumber: surah.surahNumber,
    surahName: surah.surahNameEnglish,
    ...ayah,
  };
};

/**
 * Search ayahs (Arabic / English / Bangla)
 */
const searchAyahs = async (filters: any, options: any) => {
  const { q } = filters;
  const { page = 1, limit = 10 } = options;

  if (!q) {
    return {
      meta: { page: 1, limit: 0, total: 0 },
      data: [],
    };
  }

  let results: any[] = [];

  quranData.forEach((surah: any) => {
    surah.ayahs.forEach((ayah: any) => {
      if (
        ayah.textArabic.includes(q) ||
        ayah.translationEnglish.toLowerCase().includes(q.toLowerCase()) ||
        ayah.translationBangla.includes(q)
      ) {
        results.push({
          surahNumber: surah.surahNumber,
          surahName: surah.surahNameEnglish,
          ...ayah,
        });
      }
    });
  });

  const total = results.length;

  const start = (Number(page) - 1) * Number(limit);
  const paginated = results.slice(start, start + Number(limit));

  return {
    meta: {
      page: Number(page),
      limit: Number(limit),
      total,
    },
    data: paginated,
  };
};

export const AyatService = {
  getAllAyahs,
  getSingleAyah,
  searchAyahs,
};
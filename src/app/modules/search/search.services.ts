import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "../../data/quran.json");

const quranData = JSON.parse(fs.readFileSync(filePath, "utf-8"));

/**
 * Search Ayahs globally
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
      const match =
        ayah.textArabic.includes(q) ||
        ayah.translationEnglish.toLowerCase().includes(q.toLowerCase()) ||
        ayah.translationBangla.includes(q);

      if (match) {
        results.push({
          surahNumber: surah.surahNumber,
          surahName: surah.surahNameEnglish,
          surahNameArabic: surah.surahNameArabic,
          revelationPlace: surah.revelationPlace,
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

/**
 * Search Surahs by name
 */
const searchSurahs = async (filters: any) => {
  const { q } = filters;

  if (!q) return [];

  const results = quranData.filter(
    (surah: any) =>
      surah.surahNameEnglish.toLowerCase().includes(q.toLowerCase()) ||
      surah.surahNameArabic.includes(q)
  );

  return results.map((s: any) => ({
    surahNumber: s.surahNumber,
    surahNameEnglish: s.surahNameEnglish,
    surahNameArabic: s.surahNameArabic,
    revelationPlace: s.revelationPlace,
    totalAyahs: s.ayahs.length,
  }));
};

export const SearchService = {
  searchAyahs,
  searchSurahs,
};
import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "../../data/quran.json");

// load once (performance optimized)
const quranData = JSON.parse(fs.readFileSync(filePath, "utf-8"));

const getAllSurahs = async (filters: any, options: any) => {
  const { page = 1, limit = 10, sortBy, sortOrder } = options;

  let data = [...quranData?.quran];

  // filtering
  if (filters.surahNameEnglish) {
    data = data.filter((s) =>
      s.surahNameEnglish
        .toLowerCase()
        .includes(filters.surahNameEnglish.toLowerCase())
    );
  }

  if (filters.revelationPlace) {
    data = data.filter(
      (s) =>
        s.revelationPlace.toLowerCase() ===
        filters.revelationPlace.toLowerCase()
    );
  }

  // sorting
  if (sortBy) {
    data.sort((a: any, b: any) => {
      if (sortOrder === "desc") {
        return a[sortBy] < b[sortBy] ? 1 : -1;
      } else {
        return a[sortBy] > b[sortBy] ? 1 : -1;
      }
    });
  }

  const total = data.length;

  // pagination
  const startIndex = (Number(page) - 1) * Number(limit);
  const paginatedData = data.slice(
    startIndex,
    startIndex + Number(limit)
  );

  return {
    meta: {
      page: Number(page),
      limit: Number(limit),
      total,
    },
    data: paginatedData,
  };
};

const getSingleSurah = async (id: number) => {
    console.log(id);
  const surah = quranData.quran.find((s: any) => s.surahNumber === id);

  if (!surah) {
    throw new Error("Surah not found");
  }

  return surah;
};

const searchAyahs = async (filters: any, options: any) => {
  const { page = 1, limit = 10 } = options;
  const { q } = filters;

  if (!q) {
    return {
      meta: { page: 1, limit: 0, total: 0 },
      data: [],
    };
  }

  let results: any[] = [];

  quranData.quran.forEach((surah: any) => {
    surah.ayahs.forEach((ayah: any) => {
      if (
        ayah.textArabic.includes(q) ||
        ayah.translationEnglish.toLowerCase().includes(q.toLowerCase()) ||
        ayah.translationBangla.includes(q)
      ) {
        results.push({
          surahNumber: surah.surahNumber,
          surahName: surah.surahNameEnglish,
          ayahNumber: ayah.ayahNumber,
          textArabic: ayah.textArabic,
          translationEnglish: ayah.translationEnglish,
          translationBangla: ayah.translationBangla,
        });
      }
    });
  });

  const total = results.length;

  // pagination
  const startIndex = (Number(page) - 1) * Number(limit);
  const paginatedData = results.slice(
    startIndex,
    startIndex + Number(limit)
  );

  return {
    meta: {
      page: Number(page),
      limit: Number(limit),
      total,
    },
    data: paginatedData,
  };
};

export const SurahService = {
  getAllSurahs,
  getSingleSurah,
  searchAyahs,
};
const BASE_URL =
  "https://cdn.islamic.network/quran/audio-surah/128";

const AYAH_BASE_URL =
  "https://cdn.islamic.network/quran/audio/128";

const getSurahAudio = async (surahNumber: number) => {
  // Example:
  // https://cdn.islamic.network/quran/audio-surah/128/1.mp3

  const url = `${BASE_URL}/${surahNumber}.mp3`;

  return {
    surahNumber,
    audioUrl: url,
  };
};

const getAyahAudio = async (
  surahNumber: number,
  ayahNumber: number
) => {
  // NOTE: many APIs require specific format like:
  // 001001.mp3 (surah + ayah padded)

  const formattedSurah = String(surahNumber).padStart(3, "0");
  const formattedAyah = String(ayahNumber).padStart(3, "0");

  const fileId = `${formattedSurah}${formattedAyah}`;

  const url = `${AYAH_BASE_URL}/${fileId}.mp3`;

  return {
    surahNumber,
    ayahNumber,
    audioUrl: url,
  };
};

export const AudioService = {
  getSurahAudio,
  getAyahAudio,
};
import { Request, Response } from "express";
import { AudioService } from "./audio.services";
import catchAsync from "../../shared/catchAsync";
import sendResponse from "../../shared/sendResponse";


const getSurahAudio = catchAsync(async (req: Request, res: Response) => {
  const { surahNumber } = req.params;

  const result = await AudioService.getSurahAudio(Number(surahNumber));

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Surah audio fetched successfully!",
    data: result,
  });
});

const getAyahAudio = catchAsync(async (req: Request, res: Response) => {
  const { surahNumber, ayahNumber } = req.params;

  const result = await AudioService.getAyahAudio(
    Number(surahNumber),
    Number(ayahNumber)
  );

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Ayah audio fetched successfully!",
    data: result,
  });
});

export const AudioController = {
  getSurahAudio,
  getAyahAudio,
};
import { Request, Response } from "express";

import catchAsync from "../../shared/catchAsync";
import pick from "../../helper/pick";
import { SurahService } from "./surah.services";
import sendResponse from "../../shared/sendResponse";

// allowed filter fields
const surahFilterableFields = ["surahNameEnglish", "revelationPlace"];

const getAllSurahs = catchAsync(async (req: Request, res: Response) => {
  const filters = pick(req.query, surahFilterableFields);

  const options = pick(req.query, [
    "page",
    "limit",
    "sortBy",
    "sortOrder",
  ]);

  const result = await SurahService.getAllSurahs(filters, options);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Surahs retrieved successfully!",
    meta: result.meta,
    data: result.data,
  });
});

const getSingleSurah = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;

  const result = await SurahService.getSingleSurah(Number(id));

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Surah retrieved successfully!",
    data: result,
  });
});

const searchAyahs = catchAsync(async (req: Request, res: Response) => {
  const filters = pick(req.query, ["q"]);

  const options = pick(req.query, ["page", "limit"]);

  const result = await SurahService.searchAyahs(filters, options);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Ayah search results",
    meta: result.meta,
    data: result.data,
  });
});

export const SurahController = {
  getAllSurahs,
  getSingleSurah,
  searchAyahs,
};
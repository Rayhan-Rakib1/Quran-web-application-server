import { Request, Response } from "express";
import { AyatService } from "./ayat.services";
import catchAsync from "../../shared/catchAsync";
import pick from "../../helper/pick";
import sendResponse from "../../shared/sendResponse";


const getAllAyahs = catchAsync(async (req: Request, res: Response) => {
  const options = pick(req.query, ["page", "limit"]);

  const result = await AyatService.getAllAyahs(options);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "All ayahs retrieved successfully!",
    meta: result.meta,
    data: result.data,
  });
});

const getSingleAyah = catchAsync(async (req: Request, res: Response) => {
  const { surahNumber, ayahNumber } = req.params;

  const result = await AyatService.getSingleAyah(
    Number(surahNumber),
    Number(ayahNumber)
  );

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Ayah retrieved successfully!",
    data: result,
  });
});

const searchAyahs = catchAsync(async (req: Request, res: Response) => {
  const filters = pick(req.query, ["q"]);
  const options = pick(req.query, ["page", "limit"]);

  const result = await AyatService.searchAyahs(filters, options);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Ayah search results",
    meta: result.meta,
    data: result.data,
  });
});

export const AyatController = {
  getAllAyahs,
  getSingleAyah,
  searchAyahs,
};
import { Request, Response } from "express";
import catchAsync from "../../shared/catchAsync";
import pick from "../../helper/pick";
import { SearchService } from "./search.services";
import sendResponse from "../../shared/sendResponse";


const searchAyahs = catchAsync(async (req: Request, res: Response) => {
  const filters = pick(req.query, ["q"]);
  const options = pick(req.query, ["page", "limit"]);

  const result = await SearchService.searchAyahs(filters, options);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Ayah search results fetched successfully!",
    meta: result.meta,
    data: result.data,
  });
});

const searchSurahs = catchAsync(async (req: Request, res: Response) => {
  const filters = pick(req.query, ["q"]);

  const result = await SearchService.searchSurahs(filters);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Surah search results fetched successfully!",
    data: result,
  });
});

export const SearchController = {
  searchAyahs,
  searchSurahs,
};
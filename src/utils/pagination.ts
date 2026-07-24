import {
  PaginationConfig,
  PaginationParams,
  PaginationQuery,
} from "../types/pagination";

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 20;
const MAX_LIMIT = 100;

export const buildPagination = (
  query: PaginationQuery,
  config: PaginationConfig = {},
): PaginationParams => {
  const {
    defaultPage = DEFAULT_PAGE,
    defaultLimit = DEFAULT_LIMIT,
    maxLimit = MAX_LIMIT,
  } = config;
  const page = Number.parseInt(query.page ?? "", 10);
  const limit = Number.parseInt(query.limit ?? "", 10);

  const validPage = Number.isNaN(page) || page < 1 ? defaultPage : page;
  const validLimit =
    Number.isNaN(limit) || limit < 1 ? defaultLimit : Math.min(limit, maxLimit);
  const skip = (validPage - 1) * validLimit;

  return {
    page: validPage,
    limit: validLimit,
    skip,
    take: validLimit,
  };
};

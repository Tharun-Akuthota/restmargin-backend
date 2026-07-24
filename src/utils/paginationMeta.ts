import { PaginationMeta } from "../types/pagination";

interface PaginationMetaInput {
  page: number;
  limit: number;
  total: number;
}

export const buildPaginationMeta = ({
  page,
  limit,
  total,
}: PaginationMetaInput): PaginationMeta => ({
  page,
  limit,
  total,
  totalPages: Math.ceil(total / limit),
});

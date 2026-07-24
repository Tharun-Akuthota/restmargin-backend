import { SortOrder } from "../types/sorting";

interface BuildSortingOptions<T extends string> {
  sortBy?: T;
  sortOrder?: SortOrder;
  defaultSortBy: T;
  sortableFields: readonly T[];
}

type SortingResults<T extends string> = Partial<Record<T, SortOrder>>;

export const buildSorting = <T extends string>({
  sortBy,
  sortOrder,
  defaultSortBy,
  sortableFields,
}: BuildSortingOptions<T>): SortingResults<T> => {
  const validSortBy =
    sortBy && sortableFields.includes(sortBy) ? sortBy : defaultSortBy;

  const validSortOrder = sortOrder === "desc" ? "desc" : "asc";
  const orderBy = {
    [validSortBy]: validSortOrder,
  } as SortingResults<T>;

  return orderBy;
};

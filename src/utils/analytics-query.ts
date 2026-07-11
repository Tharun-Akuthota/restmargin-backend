import { Prisma } from "@prisma/client";
import { AnalyticsFilter } from "../types/analytics";
import { start } from "node:repl";
import { gte } from "zod";

export const buildAnalyticsWhereClause = (filter: AnalyticsFilter): Prisma.OrderWhereInput => {
  const { restaurantId, startDate, endDate } = filter;

  return {
    restaurantId,

    ...(startDate && endDate
      ? {
          orderDate: {
            gte: startDate,
            lte: endDate,
          },
        }
      : {}),
  };
};

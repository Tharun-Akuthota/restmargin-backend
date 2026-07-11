import { z } from "zod";

export const analyticsFilterSchema = z
  .object({
    startDate: z.string().optional(),
    endDate: z.string().optional(),
  })
  .refine(
    (data) => {
      if (!data.startDate || !data.endDate) {
        return true;
      }
      return new Date(data.startDate) <= new Date(data.endDate);
    },
    {
      message: "startDate must be before endDate",
      path: ["startDate"],
    },
  );

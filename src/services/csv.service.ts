import fs from "fs";
import csv from "csv-parser";
import prisma from "../config/prisma";

interface ProcessCSVParams {
  filePath: string;
  restaurantId: string;
  uploadId: string;
}

interface CsvOrderRow {
  OrderID: string;
  Dish: string;
  Amount: string;
  Commission: string;
  RestaurantDiscount: string;
  GST: string;
  NetPayout: string;
}

export const processCSV = async ({
  filePath,
  restaurantId,
  uploadId,
}: ProcessCSVParams) => {
  return new Promise<void>((resolve, reject) => {
    const results: CsvOrderRow[] = [];

    fs.createReadStream(filePath)
      .pipe(csv())
      .on("data", (data) => {
        results.push(data);
      })
      .on("end", async () => {
        try {
          const parseCurrency = (value: string) =>
            Number.parseFloat(value) || 0;

          const formattedOrders = results.map((row) => ({
            externalOrderId: row.OrderID,
            platform: "SWIGGY",
            orderDate: new Date(), // to be changed in future
            dishName: row.Dish,
            grossAmount: parseCurrency(row.Amount),
            commission: parseCurrency(row.Commission),
            restaurantDiscount: parseCurrency(row.RestaurantDiscount || 0),
            gst: parseCurrency(row.GST),
            netPayout: parseCurrency(row.NetPayout),
            restaurantId,
          }));

          await prisma.$transaction(async (tx) => {
            await tx.order.createMany({
              data: formattedOrders,
              skipDuplicates: true,
            });

            await tx.upload.update({
              where: {
                id: uploadId,
              },
              data: {
                status: "PROCESSED",
              },
            });
          });

          resolve();
        } catch (err) {
          try {
            await prisma.upload.update({
              where: { id: uploadId },
              data: { status: "FAILED" },
            });
          } catch (updateError) {
            console.error("Failed to update upload status: ", updateError);
          }

          reject(err);
        }
      })
      .on("error", (error) => {
        reject(error);
      });
  });
};

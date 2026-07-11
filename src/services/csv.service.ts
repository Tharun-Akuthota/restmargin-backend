import fs from "fs";
import csv from "csv-parser";
import prisma from "../config/prisma";

interface ProcessCSVParams {
  filePath: string;
  restaurantId: string;
  uploadId: string;
}

export const processCSV = async ({
  filePath,
  restaurantId,
  uploadId,
}: ProcessCSVParams) => {
  return new Promise<void>((resolve, reject) => {
    const results: any[] = [];

    fs.createReadStream(filePath)
      .pipe(csv())
      .on("data", (data) => {
        results.push(data);
      })
      .on("end", async () => {
        try {
          const formattedOrders = results.map((row) => ({
            externalOrderId: row.OrderID,
            platform: "SWIGGY",
            orderDate: new Date(),
            dishName: row.Dish,
            grossAmount: parseFloat(row.Amount),
            commission: parseFloat(row.Commission),
            restaurantDiscount: parseFloat(row.RestaurantDiscount || 0),
            gst: parseFloat(row.GST),
            netPayout: parseFloat(row.NetPayout),
            restaurantId,
          }));

          console.log(formattedOrders);

          if (formattedOrders.length > 0) {
            await prisma.order.createMany({
              data: formattedOrders,
              skipDuplicates: true,
            });
          }

          await prisma.upload.update({
            where: { id: uploadId },
            data: {
              status: "PROCESSED",
            },
          });

          resolve();
        } catch (err) {
          reject(err);
        }
      })
      .on("error", (error) => {
        reject(error);
      });
  });
};

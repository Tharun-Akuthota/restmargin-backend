/*
  Warnings:

  - A unique constraint covering the columns `[restaurantId,dishName]` on the table `DishCost` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[restaurantId,externalOrderId]` on the table `Order` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "DishCost_restaurantId_dishName_key" ON "DishCost"("restaurantId", "dishName");

-- CreateIndex
CREATE UNIQUE INDEX "Order_restaurantId_externalOrderId_key" ON "Order"("restaurantId", "externalOrderId");

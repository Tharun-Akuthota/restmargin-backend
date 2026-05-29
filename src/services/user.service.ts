import prisma from "../config/prisma";

export const getAllUsers = async () => {
  const users = await prisma.user.findMany({
    select: {
      id: true,
      email: true,
      role: true,
      createdAt: true,
      restaurantId: true,
    },
  });

  return users;
};

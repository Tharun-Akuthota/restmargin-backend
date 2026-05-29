import prisma from "../config/prisma";
import { comparePassword, hashPassword } from "../utils/hash";
import { generateToken } from "../utils/jwt";

export const registerUser = async (data: any) => {
  const { email, password, restaurantName, city } = data;

  const existingUser = await prisma.user.findUnique({ where: { email } });

  if (existingUser) {
    throw new Error("User already exists");
  }

  const hashedPassword = await hashPassword(password);

  const restaurant = await prisma.restaurant.create({
    data: {
      name: restaurantName,
      city,
    },
  });

  const user = await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
      restaurantId: restaurant.id,
    },
  });

  const token = generateToken({
    userId: user.id,
    restaurantId: restaurant.id,
  });

  return { user, token };
};

export const loginUser = async (data: any) => {
  const { email, password } = data;

  const user = await prisma.user.findUnique({ where: { email } });

  if (!user) {
    throw new Error("Invalid Credentials");
  }

  const isMatch = await comparePassword(password, user.password);

  if (!isMatch) {
    throw new Error("Invalid Credentials");
  }

  const token = generateToken({
    userId: user.id,
    restaurantId: user.restaurantId,
  });

  return { user, token };
};
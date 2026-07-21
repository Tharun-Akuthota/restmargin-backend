import prisma from "../config/prisma";
import { comparePassword, hashPassword } from "../utils/hash";
import { generateToken } from "../utils/jwt";
import { RegisterUserDto, LoginUserDto } from "../types/auth";
import { AppError } from "../errors/AppError";

export const registerUser = async (data: RegisterUserDto) => {
  const { email, password, restaurantName, city } = data;

  const existingUser = await prisma.user.findUnique({ where: { email } });

  if (existingUser) {
    throw new AppError("User already exists", 409);
  }

  const hashedPassword = await hashPassword(password);

  const { user, restaurant } = await prisma.$transaction(async (tx) => {
    const restaurant = await tx.restaurant.create({
      data: {
        name: restaurantName,
        city,
      },
    });

    const user = await tx.user.create({
      data: {
        email,
        password: hashedPassword,
        restaurantId: restaurant.id,
      },
    });

    return {
      restaurant,
      user,
    };
  });

  const token = generateToken({
    userId: user.id,
    restaurantId: restaurant.id,
  });
  const { password: _, ...safeUser } = user;

  return { user: safeUser, token };
};

export const loginUser = async (data: LoginUserDto) => {
  const { email, password } = data;

  const user = await prisma.user.findUnique({ where: { email } });

  if (!user) {
    throw new AppError("Invalid email or password", 401);
  }

  const isMatch = await comparePassword(password, user.password);

  if (!isMatch) {
    throw new AppError("Invalid email or password", 401);
  }

  const token = generateToken({
    userId: user.id,
    restaurantId: user.restaurantId,
  });
  const { password: _, ...safeUser } = user;

  return { user: safeUser, token };
};

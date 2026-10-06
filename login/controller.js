import { generateTokens } from "../middlewares/auth.middleware.js";
import { catchAsync, createAppError } from "../middlewares/error.middleware.js";
import "dotenv/config";

const getIsProduction = (req) => {
  return process.env.NODE_ENV === "production" || req.get("host").includes("onrender.com");
};

export const login = catchAsync(async (req, res, next) => {
  const { username, password } = req.body;

  if (username !== process.env.ADMIN_USERNAME || password !== process.env.ADMIN_PASSWORD) {
    return next(createAppError("Неверное имя пользователя или пароль", 400));
  }

  const { accessToken } = await generateTokens(username);
  const isProduction = getIsProduction(req);

  if (typeof res.cookie !== "function") {
    return next(createAppError("Библиотека cookie-parser не подключена или подключена неправильно!", 500));
  }

  res.cookie("authToken", accessToken, {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    maxAge: 2 * 60 * 60 * 1000,
  });

  return res.status(200).json({ username });
});

export const checkAuth = catchAsync(async (req, res, next) => {
  return res.status(200).json({ username: req.username });
});

export const logout = catchAsync(async (req, res, next) => {
  const isProduction = getIsProduction(req);

  res.clearCookie("authToken", {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
  });
  
  return res.status(200).json({ success: true, message: "Выход из системы успешен" });
});

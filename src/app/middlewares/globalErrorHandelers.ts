import { ErrorHandler } from "hono";
import { HTTPException } from "hono/http-exception";
import { ZodError } from "zod";
import { AppError } from "../Ultis/AppError";
import { parseDrizzleError } from "../Ultis/drizzle-error";

export const globalErrorHandler: ErrorHandler = (err, c) => {
  // Bun-এর এনভায়রনমেন্ট চেক
  const isDev = Bun.env.NODE_ENV !== "production";

  // ১. কাস্টম AppError
  if (err instanceof AppError) {
    return c.json(
      {
        success: false,
        code: err.code || "APP_ERROR",
        message: err.message,
        rawError: err.message,
        ...(isDev && { stack: err.stack }),
      },
      err.statusCode,
    );
  }

  // ২. Drizzle Query Error (প্রোডাকশনে query হাইড থাকবে)
  const dbError = parseDrizzleError(err, isDev);
  if (dbError) {
    return c.json(
      {
        success: false,
        code: dbError.code,
        message: dbError.message,
        rawError: dbError.rawError,
        ...(isDev && { stack: err.stack }),
      },
      dbError.status,
    );
  }

  // ৩. Zod Validation Error
  if (err instanceof ZodError) {
    return c.json(
      {
        success: false,
        code: "VALIDATION_ERROR",
        message: "ইনপুট ডেটা সঠিক নয়।",
        errors: err.flatten().fieldErrors,
        rawError: err.issues,
        ...(isDev && { stack: err.stack }),
      },
      400,
    );
  }

  // ৪. Hono HTTPException
  if (err instanceof HTTPException) {
    return c.json(
      {
        success: false,
        code: "HTTP_EXCEPTION",
        message: err.message,
        rawError: err.cause || err.message,
        ...(isDev && { stack: err.stack }),
      },
      err.status,
    );
  }

  // ৫. অজানা যেকোনো সার্ভার এরর
  return c.json(
    {
      success: false,
      code: "INTERNAL_SERVER_ERROR",
      message: err.message || "সার্ভারে অভ্যন্তরীণ সমস্যা হয়েছে।",
      rawError: {
        name: err.name,
        message: err.message,
        cause: (err as any).cause,
      },
      ...(isDev && { stack: err.stack }),
    },
    500,
  );
};

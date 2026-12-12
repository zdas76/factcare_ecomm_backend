import { ContentfulStatusCode } from "hono/utils/http-status";

export class AppError extends Error {
  public statusCode: ContentfulStatusCode;
  public code?: string;

  constructor(
    message: string,
    statusCode: ContentfulStatusCode = 400,
    code?: string,
  ) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    Object.setPrototypeOf(this, AppError.prototype);
  }
}


import type { Context } from "hono";

export const sendResponse = <T>(
    c: Context,
    message: string,
    data: T,
    status: 200 | 201 = 200,
) => {
    return c.json(
        {
            success: true,
            message,
            data,
        },
        status,
    );
};

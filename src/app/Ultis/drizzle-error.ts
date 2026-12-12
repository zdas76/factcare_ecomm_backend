import { DrizzleQueryError } from "drizzle-orm";
import { ContentfulStatusCode } from "hono/utils/http-status";

interface FormattedDbError {
  status: ContentfulStatusCode;
  code: string;
  message: string;
  rawError: {
    pgCode?: string;
    pgMessage?: string;
    detail?: string;
    constraint?: string;
    table?: string;
    column?: string;
    query?: string;
  };
}

export function parseDrizzleError(
  err: unknown,
  isDev: boolean,
): FormattedDbError | null {
  if (!(err instanceof DrizzleQueryError)) {
    return null;
  }

  const pgError = err.cause as
    | {
        code?: string;
        message?: string;
        detail?: string;
        constraint?: string;
        table?: string;
        column?: string;
      }
    | undefined;

  const rawError = {
    pgCode: pgError?.code,
    pgMessage: pgError?.message || err.message,
    detail: pgError?.detail,
    constraint: pgError?.constraint,
    table: pgError?.table,
    column: pgError?.column,
    // শুধুমাত্র ডেভেলপমেন্ট মোডে আসল SQL query দেখাবে
    ...(isDev && { query: err.query }),
  };

  if (!pgError?.code) {
    return {
      status: 500,
      code: "DB_QUERY_ERROR",
      message: pgError?.message || "ডাটাবেস কুয়েরি পরিচালনায় সমস্যা হয়েছে।",
      rawError,
    };
  }

  switch (pgError.code) {
    case "23505": {
      const match = pgError.detail?.match(/Key \((.*?)\)=/);
      const fieldName = match ? match[1] : "তথ্য";

      return {
        status: 409,
        code: "DUPLICATE_ENTRY",
        message: `এই ${fieldName} ইতিমধ্যে ডাটাবেসে বিদ্যমান।`,
        rawError,
      };
    }

    case "23503":
      return {
        status: 400,
        code: "FOREIGN_KEY_VIOLATION",
        message: "সম্পর্কিত তথ্যটি খুঁজে পাওয়া যায়নি বা সঠিক নয়।",
        rawError,
      };

    case "23502":
      return {
        status: 400,
        code: "NOT_NULL_VIOLATION",
        message: `'${pgError.column || "একটি প্রয়োজনীয়"}' ফিল্ডটি ফাঁকা রাখা যাবে না।`,
        rawError,
      };

    case "22P02":
      return {
        status: 400,
        code: "INVALID_INPUT_SYNTAX",
        message: "ইনপুট ডেটার ফরম্যাট সঠিক নয়।",
        rawError,
      };

    case "22001":
      return {
        status: 400,
        code: "VALUE_TOO_LONG",
        message: "প্রদত্ত লেখাটি নির্ধারিত সীমার চেয়ে বড়।",
        rawError,
      };

    default:
      return {
        status: 500,
        code: "DATABASE_ERROR",
        message: pgError.message || "ডাটাবেসে অপ্রত্যাশিত ত্রুটি ঘটেছে।",
        rawError,
      };
  }
}

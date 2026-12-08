import { env } from "./env";

export const authConfig = {
  jwt: {
    secret: env.JWT_SECRET,
    accessTokenExpiresIn: env.JWT_ACCESS_TOKEN_EXPIRES_IN,
    refreshTokenExpiresIn: env.JWT_REFRESH_TOKEN_EXPIRES_IN,
  },
  bcrypt: {
    saltRounds: env.HASH_ROUNDS,
  },
} as const;

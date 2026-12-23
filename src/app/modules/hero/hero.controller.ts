import type { Context, Handler } from "hono";
import { mkdir } from "node:fs/promises";
import { join, parse } from "node:path";
import { sendResponse } from "../../helper/sendResponse";
import { heroService } from "./hero.service";
import {
  createHeroSchema,
  heroIdSchema,
  updateHeroSchema,
} from "./hero.validation";

const HERO_DIR = "./uploads/heroes";
await mkdir(HERO_DIR, { recursive: true });

const parseHeroBody = async (c: Context) => {
  const contentType = c.req.header("content-type") ?? "";

  if (contentType.includes("multipart/form-data")) {
    const rawBody = await c.req.parseBody();
    let image =
      typeof rawBody.image === "string" ? rawBody.image : undefined;
    const file = rawBody.image;

    if (file instanceof File) {
      const { name } = parse(file.name);
      const resizedBytes = await new Bun.Image(file)
        .resize(1600, 900, { fit: "inside", withoutEnlargement: true })
        .webp({ quality: 82 })
        .bytes();

      image = join(HERO_DIR, `${name}-${crypto.randomUUID()}.webp`);
      await Bun.write(image, resizedBytes);
    }

    return {
      ...(image ? { image } : {}),
      title: typeof rawBody.title === "string" ? rawBody.title : undefined,
      shortDescription:
        typeof rawBody.shortDescription === "string"
          ? rawBody.shortDescription
          : typeof rawBody.short_description === "string"
            ? rawBody.short_description
            : undefined,
      highlightText:
        typeof rawBody.highlightText === "string"
          ? rawBody.highlightText
          : typeof rawBody.highlight_text === "string"
            ? rawBody.highlight_text
            : undefined,
    };
  }

  return c.req.json();
};

const createHero: Handler = async (c) => {
  const body = createHeroSchema.parse(await parseHeroBody(c));
  const hero = await heroService.createHero(body);
  return sendResponse(c, "Hero section created successfully", hero, 201);
};

const getAllHeroes: Handler = async (c) => {
  const heroes = await heroService.getAllHeroes();
  return sendResponse(c, "Hero sections fetched successfully", heroes);
};

const getHeroById: Handler = async (c) => {
  const id = heroIdSchema.parse(c.req.param("id"));
  const hero = await heroService.getHeroById(id);
  return sendResponse(c, "Hero section fetched successfully", hero);
};

const updateHero: Handler = async (c) => {
  const id = heroIdSchema.parse(c.req.param("id"));
  const body = updateHeroSchema.parse(await parseHeroBody(c));
  const hero = await heroService.updateHero(id, body);
  return sendResponse(c, "Hero section updated successfully", hero);
};

const deleteHero: Handler = async (c) => {
  const id = heroIdSchema.parse(c.req.param("id"));
  const hero = await heroService.deleteHero(id);
  return sendResponse(c, "Hero section deleted successfully", hero);
};

export const heroController = {
  createHero,
  getAllHeroes,
  getHeroById,
  updateHero,
  deleteHero,
};

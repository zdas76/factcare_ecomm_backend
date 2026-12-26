import type { Context, Handler } from "hono";
import { parseBody } from "../../Ultis/parseBody";
import { sendResponse } from "../../helper/sendResponse";
import { heroService } from "./hero.service";
import {
  createHeroSchema,
  heroIdSchema,
  updateHeroSchema,
} from "./hero.validation";

const HERO_DIR = "./uploads/heroes";

const parseHeroBody = async (c: Context) => {
  const rawBody = await parseBody<Record<string, unknown>>(c, {
    uploadDir: HERO_DIR,
    quality: 100,
  });

  return {
    ...rawBody,
    shortDescription: rawBody.shortDescription ?? rawBody.short_description,
    highlightText: rawBody.highlightText ?? rawBody.highlight_text,
    ...(rawBody.isPublished !== undefined
      ? {
          isPublished:
            typeof rawBody.isPublished === "string"
              ? rawBody.isPublished === "true"
              : rawBody.isPublished,
        }
      : {}),
  };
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

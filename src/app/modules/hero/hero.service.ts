import { AppError } from "../../Ultis/AppError";
import { deleteOldFile } from "../../Ultis/deleteOldFile";
import { heroRepository } from "./hero.repository";
import type { CreateHeroInput, UpdateHeroInput } from "./hero.validation";

const createHero = async (data: CreateHeroInput) => {
  return heroRepository.createHero(data);
};

const getAllHeroes = async () => {
  return heroRepository.getAllHeroes();
};

const getHeroById = async (id: number) => {
  const hero = await heroRepository.getHeroById(id);
  if (!hero) {
    throw new AppError("Hero section not found", 404, "HERO_NOT_FOUND");
  }
  return hero;
};

const updateHero = async (id: number, data: UpdateHeroInput) => {
  const existingItem = await getHeroById(id);
  const hero = await heroRepository.updateHero(id, data);
  if (!hero) {
    throw new AppError("Hero section not found", 404, "HERO_NOT_FOUND");
  }
  await deleteOldFile(existingItem.image, data.image);
  return hero;
};


const deleteHero = async (id: number) => {
  await getHeroById(id);
  const hero = await heroRepository.deleteHero(id);
  if (!hero) {
    throw new AppError("Hero section not found", 404, "HERO_NOT_FOUND");
  }
  return hero;
};

export const heroService = {
  createHero,
  getAllHeroes,
  getHeroById,
  updateHero,
  deleteHero,
};

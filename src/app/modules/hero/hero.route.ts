import { Hono } from "hono";
import { heroController } from "./hero.controller";

const route = new Hono();

route.post("/", heroController.createHero);
route.get("/", heroController.getAllHeroes);
route.get("/:id", heroController.getHeroById);
route.patch("/:id", heroController.updateHero);
route.delete("/:id", heroController.deleteHero);

export const heroRoute = route;

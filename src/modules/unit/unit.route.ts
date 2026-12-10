import { Hono } from "hono";
import { unitController } from "./unit.controller";

const route = new Hono();

route.post("/", unitController.createUnit);
route.get("/", unitController.getAllUnits);
route.get("/:id", unitController.getUnitById);
route.patch("/:id", unitController.updateUnit);
route.delete("/:id", unitController.deleteUnit);

export const unitRoute = route;
import { Handler } from "hono";
import { sendResponse } from "../../helper/sendResponse";
import { unitService } from "./unit.service";

const createUnit: Handler = async (c) => {
    const body = await c.req.json();
    const unit = await unitService.createUnit(body);
    return c.json(
        {
            success: true,
            message: "Unit created successfully",
            data: unit,
        },
        201,
    );
};

const getAllUnits: Handler = async (c) => {
    const units = await unitService.getAllUnits();
    return c.json(
        {
            success: true,
            message: "Units fetched successfully",
            data: units,
        },
        200,
    );
};

const getUnitById: Handler = async (c) => {
    const { id } = c.req.param();
    const unit = await unitService.getUnitById(Number(id));
    return sendResponse(c, "Unit fetched successfully", unit);
};

const updateUnit: Handler = async (c) => {
    const { id } = c.req.param();
    const body = await c.req.json();
    const unit = await unitService.updateUnit(Number(id), body);
    return sendResponse(c, "Unit updated successfully", unit);
};

const deleteUnit: Handler = async (c) => {
    const { id } = c.req.param();
    const unit = await unitService.deleteUnit(Number(id));
    return sendResponse(c, "Unit deleted successfully", unit);
}

export const unitController = {
    createUnit,
    getAllUnits,
    getUnitById,
    updateUnit,
    deleteUnit,
};
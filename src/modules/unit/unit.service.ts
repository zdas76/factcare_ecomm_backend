import { unitRepository } from "./unit.repository";
import { TCreateUnit, TUpdateUnit } from "./unit.validation";

const createUnit = async (unitData: TCreateUnit) => {
    return await unitRepository.createUnit(unitData);
}

const getAllUnits = async () => {
    return await unitRepository.getAllUnits();
}

const getUnitById = async (id: number) => {
    return await unitRepository.getUnitById(id);
}

const updateUnit = async (id: number, unitData: TUpdateUnit) => {
    return await unitRepository.updateUnit(id, unitData);
}

const deleteUnit = async (id: number) => {
    return await unitRepository.deleteUnit(id);
}

export const unitService = {
    createUnit,
    getAllUnits,
    getUnitById,
    updateUnit,
    deleteUnit,
};
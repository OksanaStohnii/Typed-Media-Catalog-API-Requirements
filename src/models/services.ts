import { EntityModel } from "./models"

export interface CatalogService<T extends EntityModel> {
    getAll(): T[],
    getById(id: number): T | undefined,
    create(payload: Omit<T, 'id'>): T
}
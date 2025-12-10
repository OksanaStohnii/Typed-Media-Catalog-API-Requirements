import { CatalogService, EntityModel } from "../models/models"

export abstract class AbstractRepository<T extends EntityModel> implements CatalogService<T> {
    #store:T[] = [];
    protected name : string;
    
    constructor(name:string, data: T[]) {
        this.name = name,
        this.#store = data
    }

    getAll():T[] {
        return this.#store;
    }

    getById(id:number):T | undefined {
        return this.#store.find(el => el.id === id);
    }

    protected generateId(): number {
        return Date.now();
    }

    protected updateStore(newElem: T):T {
        this.#store.push(newElem)
        return newElem
    }

    abstract create(payload: Omit<T, 'id'>): T
}
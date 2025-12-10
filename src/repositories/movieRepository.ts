import { AbstractRepository } from "./abstractRepository";
import { MovieModel, CreatePayload } from "../models/models";

const _minRuntimeMitutes = 30;

export class MovieRepository extends AbstractRepository<MovieModel> {
    constructor (initialData: MovieModel[]) {
        super("Movies", initialData)
    }

    validate(payload: CreatePayload<MovieModel>): void {
        if (payload.runtimeMinutes < _minRuntimeMitutes) {
            throw new Error(
                `runtimeMinutes must be at least ${_minRuntimeMitutes}.`
            );
        }
    }

    create(payload: CreatePayload<MovieModel>):MovieModel {
        this.validate(payload);
    
        const entity: MovieModel = {
            id: this.generateId(),
            ...payload
        }
        
        return this.updateStore(entity)
    }
}
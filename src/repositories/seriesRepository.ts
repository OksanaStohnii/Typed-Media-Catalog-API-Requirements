import { AbstractRepository } from "./abstractRepository";
import { SeriesModel, CreatePayload } from "../models/models"

export class SeriesRepository extends AbstractRepository<SeriesModel> {

  constructor(initialData: SeriesModel[]) {
    super("Series", initialData)
  }

  validate(payload: CreatePayload<SeriesModel>): void {
    if (payload.totalSeasons <= 0) {
      throw new Error("totalSeasons must be greater than 0.");
    }
  }

create(payload: CreatePayload<SeriesModel>): SeriesModel {
  this.validate(payload);

  const entity: SeriesModel = {
    id: this.generateId(),
    ...payload,
  };

  return this.updateStore(entity);
  }
}
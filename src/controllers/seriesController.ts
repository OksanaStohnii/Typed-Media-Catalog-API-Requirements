import { Request, Response } from "express";
import { SeriesRepository } from "../repositories/seriesRepository";


const series = new SeriesRepository([
  { id: 3, title: 'Serie 1', totalSeasons: 5 },
  { id: 4, title: 'Serie 2', totalSeasons: 10 },
]);

export const getAllSeriesConntroller = (_req: Request, res: Response) => {
  res.json(series.getAll());
}

export const createSerieConntroller = (req: Request, res: Response) => {
  try {
    const newSeries = series.create(req.body);
    res.status(201).json(newSeries);
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
};

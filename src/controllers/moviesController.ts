import { Request, Response } from "express";
import { MovieRepository } from "../repositories/movieRepository";


const movies = new MovieRepository([
  { id: 1, title: 'Movie 1', runtimeMinutes: 100 },
  { id: 2, title: 'Movie 2', runtimeMinutes: 150 },
]);

export const getAllMoviesController = (_req: Request, res: Response) => {
  res.json(movies.getAll());
}

export const createMoviesController = (req: Request, res: Response) => {
  try {
    const newSeries = movies.create(req.body);
    res.status(201).json(newSeries);
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
};
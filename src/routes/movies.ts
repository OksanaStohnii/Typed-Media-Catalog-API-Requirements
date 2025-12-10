import { Router } from 'express';
import { getAllMoviesController, createMoviesController } from '../controllers/moviesController';

export const moviesRouter = Router();

moviesRouter.get('/', getAllMoviesController)
            .post('/', createMoviesController)
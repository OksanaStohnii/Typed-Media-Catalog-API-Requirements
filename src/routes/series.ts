import { Router } from 'express';
import { getAllSeriesConntroller, createSerieConntroller } from '../controllers/seriesController';
export const seriesRouter = Router();

seriesRouter.get('/', getAllSeriesConntroller)
            .post('/', createSerieConntroller)
import express from "express";
import cors from "cors";
import { seriesRouter } from "./routes/series";
import { moviesRouter } from "./routes/movies";
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/movies', moviesRouter)
app.use('/series', seriesRouter);

app.listen(PORT, () => {
  console.log(`Filesystem on http://localhost:${PORT}`);
});
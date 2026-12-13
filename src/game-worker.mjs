import { HttpError } from "./errors.mjs";
import { parseGame } from "./parser.mjs";

process.once("message", (file) => {
  try {
    process.send({ game: parseGame(file) });
  } catch (error) {
    if (!(error instanceof HttpError)) throw error;
    const { status, code, message, details } = error;
    process.send({ error: { status, code, message, details } });
  }
});

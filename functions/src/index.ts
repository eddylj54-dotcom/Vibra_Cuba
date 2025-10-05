import * as functions from "firebase-functions";
import app from "./app"; // Importa la aplicación Hono desde app.ts

export const api = functions.https.onRequest(app.fetch);

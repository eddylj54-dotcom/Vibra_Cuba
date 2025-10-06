import app from "@backend/index";
import * as functions from "firebase-functions";
import { handle } from "hono/adapter/firebase";

export const api = functions.https.onRequest(handle(app));
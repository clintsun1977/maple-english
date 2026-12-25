import * as phones from "../server/phones-files.js";
import { setupModels } from "./model-installer.js";

await setupModels([phones]);

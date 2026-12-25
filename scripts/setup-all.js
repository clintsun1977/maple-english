import * as voice from "../server/model-files.js";
import * as asr from "../server/asr-files.js";
import * as phones from "../server/phones-files.js";
import { setupModels } from "./model-installer.js";

await setupModels([voice, asr, phones]);

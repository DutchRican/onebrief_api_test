import process from "process";
import { BASE_URL, MAX_TRIES, POLLING_INTERVAL } from './constants/index.js';
import { getColorFilteredData, getResultsForId, queueTestData } from "./logic/api.js";
import { parseArguments } from "./logic/arguments.js";
import { printResult } from "./logic/pprint.js";
(async () => {
    var _a;
    const { colors } = parseArguments();
    try {
        const colorFilteredData = await getColorFilteredData(colors.toString());
        if (!colorFilteredData.length) {
            console.log(`There were not tests for the color(s): ${colors}`);
            process.exit(0);
        }
        const { status, id } = await queueTestData(colorFilteredData);
        if (status !== 'received') {
            throw new Error('Bad status received from /test-format');
        }
        const results = await getResultsForId(id, POLLING_INTERVAL, MAX_TRIES);
        // console.log(results)
        printResult(results);
    }
    catch (err) {
        if (((_a = err.cause) === null || _a === void 0 ? void 0 : _a.code) === 'ECONNREFUSED') {
            console.error(`Connection refused, please make sure that the server is running at: ${BASE_URL}`);
        }
        else {
            console.error(err.message);
        }
        process.exit(1);
    }
})();

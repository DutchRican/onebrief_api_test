import { parseArgs } from "util";
import { DEFAULT_COLOR } from "../constants/index.js";
import { printHelp } from "./pprint.js";
const args = process.argv.slice(2);
export const parseArguments = () => {
    const options = {
        colors: {
            type: 'string',
            default: DEFAULT_COLOR,
        },
        help: {
            type: "boolean",
        }
    };
    const { values, positionals } = parseArgs({ args, options, allowPositionals: true, strict: false });
    if (positionals.length || typeof values.colors === 'boolean' || values.help) {
        printHelp();
    }
    return values;
};

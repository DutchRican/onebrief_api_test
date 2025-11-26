import fs from 'fs/promises';
import { Result } from "../types/interfaces.js";
import { printDetailedReport, printShortReport } from "./pprint.js";

export const writeResult = async (result: Result, failuresOnly: boolean = false) => {
	const colors = Object.keys(result);

	if (failuresOnly) {
		await fs.writeFile('test.report', printShortReport({ colors, result }).join('\n'), 'utf-8');
	} else {
		await fs.writeFile('test.report', printDetailedReport({ colors, result }).join('\n'), 'utf-8');
	}
}
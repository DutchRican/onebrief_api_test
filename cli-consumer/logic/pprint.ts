import { ColorData, Result } from "../types/interfaces.js";

const statusMap: { [key: string]: string } = {
	'Pass': '✅',
	'Fail': '❌',
	'Pending': '⏳',
	'Skipped': '🫥 '
}

const _printEntry = (entries: ColorData[], failuresOnly: boolean = false): string[] => {
	if (!entries.length) return [];
	const output = [];
	const padding = '   ';
	for (const entry of entries) {
		if (failuresOnly && entry.status !== 'Fail') continue;
		output.push(`${statusMap[entry.status] || ' '} ${entry.status.toUpperCase()}: ${entry.description}`);
		output.push(`${padding}ID: ${entry.id}`);
		output.push(`${padding}Date: ${entry.date}`);
		output.push(`${padding}Value: ${entry.value}`);
		entry.status === 'Fail' && output.push(`${padding}Failure Reason: ${entry.errorDetails}`);
		entry.additionalInfo && output.push(`${padding}AdditionalInfo: ${entry.additionalInfo}`);
		output.push('\n');
	}
	return output;
}

export const printHelp = () => {
	console.log('Usage:');
	console.log('Running from local:')
	console.log('run npm cli\t Default "sky-blue" is used.');
	console.log('run npm cli -- --colors red');
	console.log('run npm cli -- --colors red,blue,purple');
	console.log('\nRunning from install:')
	console.log('onebrief-cli   Default "sky-blue" is used.');
	console.log('onebrief-cli --colors red');
	console.log('onebrief-cli --colors red,blue,purple');
	process.exit(0);
}

export const printFullSummary = ({ total_pass, total_fail, total_skipped, total_pending }: { total_pass: number, total_fail: number, total_skipped: number, total_pending: number }): string[] => {
	const output = [];
	output.push('-'.repeat(80));
	output.push(`Summary Test Suite: ${total_pass} passed, ${total_fail} failed, ${total_skipped} skipped, ${total_pending} pending`);
	output.push('-'.repeat(80));
	return output;
}

export const printDetailedReport = ({ colors, result }: { colors: string[], result: Result }): string[] => {
	const output: string[] = [];
	for (const color of colors) {
		const { pass, fail, pending, skipped } = result[color];
		output.push('-'.repeat(80));
		output.push(`Results for: ${color}`);
		output.push('-'.repeat(80));
		output.push(...Object.values(result[color]).map((data) => _printEntry(data, false)).flat());
		output.push('-'.repeat(80));
		output.push(`Summary Test Suite "${color}": ${pass.length} passed, ${fail.length} failed, ${skipped.length} skipped, ${pending.length} pending`)
		output.push('-'.repeat(80));
	}
	return output;
}

export const printShortReport = ({ colors, result }: { colors: string[], result: Result }): string[] => {
	let total_pass = 0, total_fail = 0, total_pending = 0, total_skipped = 0;
	const output = [];
	for (const color of colors) {
		const { pass, fail, pending, skipped } = result[color];
		total_pass += pass.length;
		total_fail += fail.length;
		total_pending += pending.length;
		total_skipped += skipped.length;
		output.push(...Object.values(result[color]).map((data) => _printEntry(data, true)).flat());
	}
	output.push(...printFullSummary({ total_pass, total_fail, total_pending, total_skipped }));
	return output;
}

export const printResult = async (result: Result, failuresOnly: boolean = false) => {
	const colors = Object.keys(result);

	if (failuresOnly) {
		console.log(printShortReport({ colors, result }).join('\n'));
	} else {
		console.log(printDetailedReport({ colors, result }).join('\n'));
	}

}
const statusMap = {
    'Pass': '✅',
    'Fail': '❌',
    'Pending': '⏳',
    'Skipped': '🫥 '
};
const _printEntry = (entries) => {
    if (!entries.length)
        return;
    const padding = '   ';
    for (const entry of entries) {
        console.log(`${statusMap[entry.status] || ' '} ${entry.status.toUpperCase()}: ${entry.description}`);
        console.log(`${padding}ID: ${entry.id}`);
        console.log(`${padding}Date: ${entry.date}`);
        console.log(`${padding}Value: ${entry.value}`);
        entry.additionalInfo && console.log(`${padding}AdditionalInfo: ${entry.additionalInfo}`);
        console.log('\n');
    }
};
export const printHelp = () => {
    console.log('Usage:');
    console.log('Running from local:');
    console.log('run npm cli\t Default "sky-blue" is used.');
    console.log('run npm cli -- --colors red');
    console.log('run npm cli -- --colors red,blue,purple');
    console.log('\nRunning from install:');
    console.log('onebrief-cli   Default "sky-blue" is used.');
    console.log('onebrief-cli --colors red');
    console.log('onebrief-cli --colors red,blue,purple');
    process.exit(0);
};
export const printResult = async (result) => {
    const colors = Object.keys(result);
    for (const color of colors) {
        const { pass, fail, pending, skipped } = result[color];
        console.log('-'.repeat(80));
        console.log(`Results for: ${color}`);
        console.log('-'.repeat(80));
        Object.values(result[color]).forEach((data) => _printEntry(data));
        console.log('-'.repeat(80));
        console.log(`Summary Test Suite "${color}": ${pass.length} passed, ${fail.length} failed, ${skipped.length} skipped, ${pending.length} pending`);
        console.log('-'.repeat(80));
    }
};

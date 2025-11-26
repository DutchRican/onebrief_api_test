const PORT = process.env.port || 3000;
const BASE_URL = process.env.base_url ? `${process.env.base_url}:${PORT}` : `http://localhost:${PORT}`;
export const getColorFilteredData = async (targetColors) => {
    const colors = targetColors.split(',');
    try {
        const resp = await fetch(`${BASE_URL}/data`);
        if (!resp.ok)
            throw new Error('Error getting test data');
        const { data } = await resp.json();
        return data.filter((item) => colors.includes(item.color));
    }
    catch (err) {
        throw err;
    }
};
export const queueTestData = async (items) => {
    try {
        const resp = await fetch(`${BASE_URL}/test-format`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ tests: items }) });
        if (!resp.ok)
            throw new Error('Error posting test-format');
        const json = await resp.json();
        return json;
    }
    catch (err) {
        throw new Error(`Error queueing data: ${err}`);
    }
};
const _postForResult = async (id) => {
    const resp = await fetch(`${BASE_URL}/retrieve`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) });
    if (!resp.ok) {
        const err = await resp.json();
        throw new Error(err.message);
    }
    const { file } = await resp.json();
    return file;
};
export const getResultsForId = async (id, interval, maxTries) => {
    return new Promise(async (resolve, reject) => {
        const poll = async () => {
            if (maxTries <= 0) {
                return reject(new Error(`Did not get a valid response within ${maxTries} tries.`));
            }
            try {
                const file = await _postForResult(id);
                if (file !== undefined) {
                    return resolve(file);
                }
                setTimeout(async () => {
                    await poll();
                }, interval);
            }
            catch (err) {
                reject(err);
            }
        };
        await poll();
    });
};

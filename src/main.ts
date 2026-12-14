import 'dotenv/config';
import { parseArgs } from 'util';
import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

const API_BASE = 'https://stlouis-mo.gov/powernap/stlouis/api.cfm/addressValidation/properties.json';
const KEY_STR = `api_key=${process.env.STL_API_KEY}`;

const { values } = parseArgs({
    options: {
        address: { type: 'string', short: 'a', default: '' },
    }
});

export async function callStlApi(address: string) {
    const res = await fetch(`${API_BASE}?${KEY_STR}&addressSearch=${address}`);
    if (res.status === 200) {
        const data = await res.json();
        console.log(data);
    } else {
        console.log(res.status);
    }
}

async function main() {
    let address: string;

    if (values.address) {
        address = values.address;
    } else {
        const rl = readline.createInterface({ input, output });
        address = await rl.question('Please enter an address to search: ');
    }

    await callStlApi(address);
    process.exit(0);
}

await main();
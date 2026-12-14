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

async function callStlApi(address: string) {
    const res = await fetch(`${API_BASE}?${KEY_STR}&addressSearch=${address}`);
    if (!res.ok) {
        console.log(`Error occured: ${res.status}: ${res.statusText}`);
        return;
    } 
    return await res.json();
}

async function gatherAddress(address: string | null) {
    if (address) {
        return address;
    }
    const rl = readline.createInterface({ input, output });
    return await rl.question('Please enter an address to search: ');
}

async function main() {
    const address = await gatherAddress(values.address);
    const apiResult = await callStlApi(address);
    
    if (!apiResult) {
        process.exit(1);
    }

    console.log(apiResult);
    process.exit(0);
}

await main();
// Refresh the portfolio snapshots: node scripts/make-portfolio-shots.mjs
// Captures each live homepage with headless Edge, then crops to 16:10.
import { execFile } from 'node:child_process';
import { existsSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { promisify } from 'node:util';
import sharp from 'sharp';

const run = promisify(execFile);
const out = resolve(import.meta.dirname, '../src/assets/portfolio');
const edge = [
	'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
	'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
].find(existsSync);

const sites = [
	{ name: 'jnesectech', url: 'https://jnesectech.com/' },
	{ name: 'dreamdrivenmoney', url: 'https://www.dreamdrivenmoney.com/' },
	{ name: 'myhostadvantage', url: 'https://myhostadvantage.com/' },
	// Map artwork only: leaves out the trip status line and the home end of the route.
	{
		name: 'cowboycountryhome',
		url: 'https://cowboycountryhome.digicomb.com/',
		crop: { left: 0, top: 0, width: 1024, height: 640 },
	},
];

await Promise.all(
	sites.map(async ({ name, url, crop }) => {
		// A separate profile per capture lets them run at once, even while Edge is open.
		const dir = mkdtempSync(join(tmpdir(), 'dh-shot-'));
		const png = join(dir, 'shot.png');
		await run(
			edge,
			[
				'--headless=new',
				'--disable-gpu',
				'--hide-scrollbars',
				'--force-device-scale-factor=1',
				'--virtual-time-budget=8000',
				'--window-size=1440,900',
				`--user-data-dir=${join(dir, 'profile')}`,
				`--screenshot=${png}`,
				url,
			],
			{ timeout: 50000 },
		);
		let img = sharp(png);
		if (crop) img = img.extract(crop);
		await img.jpeg({ quality: 88 }).toFile(join(out, `${name}.jpg`));
		console.log(`${name}.jpg`);
	}),
);

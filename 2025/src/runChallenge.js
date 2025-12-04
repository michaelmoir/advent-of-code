import { existsSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

function parseArgs(argv) {
  const args = {};

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (!arg.startsWith('-')) {
      continue;
    }

    if (arg.startsWith('--')) {
      const [key, value] = arg.slice(2).split('=');
      if (value !== undefined) {
        args[key] = value;
      } else if (argv[i + 1] && !argv[i + 1].startsWith('-')) {
        args[key] = argv[i + 1];
        i += 1;
      } else {
        args[key] = true;
      }
    } else {
      const shorthandMap = { d: 'day', c: 'challenge' };
      const key = shorthandMap[arg.slice(1)];
      if (key) {
        args[key] = argv[i + 1];
        i += 1;
      }
    }
  }

  return args;
}

function ensureNumber(value, label) {
  const parsed = Number(value);
  if (Number.isNaN(parsed) || parsed < 1) {
    console.error(`Invalid ${label} value: ${value}`);
    process.exit(1);
  }
  return parsed;
}

async function main() {
  const cliArgs = parseArgs(process.argv.slice(2));
  const day = cliArgs.day ?? process.env.DAY;
  const challenge = cliArgs.challenge ?? process.env.CHALLENGE;

  if (!day || !challenge) {
    console.error('Usage: npm run challenge -- --day=<n> --challenge=<m>');
    console.error('You can also set DAY and CHALLENGE environment variables.');
    process.exit(1);
  }

  const dayNumber = ensureNumber(day, 'day');
  const challengeNumber = ensureNumber(challenge, 'challenge');

  const dayDir = `day${dayNumber}`;
  const challengeFile = `challenge${challengeNumber}.js`;
  const absolutePath = join(__dirname, dayDir, challengeFile);

  if (!existsSync(absolutePath)) {
    console.error(`Could not find ${absolutePath}. Make sure the challenge file exists.`);
    process.exit(1);
  }

  const moduleUrl = pathToFileURL(absolutePath).href;
  const { default: runChallenge } = await import(moduleUrl);

  if (typeof runChallenge !== 'function') {
    console.error(`Challenge file ${absolutePath} does not export a default function.`);
    process.exit(1);
  }

  // Pass CLI args to the challenge function
  await runChallenge(cliArgs);
}

main();


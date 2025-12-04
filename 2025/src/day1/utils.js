import { readFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const safeDialInput = join(__dirname, '../safe-dial-input.txt');
const giftShopInput = join(__dirname, '../gift-shop-input.txt');
const lobbyInput = join(__dirname, '../lobby-input.txt');
const printingDepartmentInput = join(__dirname, '../printing-department-input.txt');
export function getRotations() {
  return readFileSync(safeDialInput, 'utf-8')
    .trim()
    .split('\n')
    .filter(Boolean)
    .map((line) => ({
      direction: line[0],
      distance: Number.parseInt(line.slice(1), 10),
    }));
}

export function normalizePosition(value) {
  return ((value % 100) + 100) % 100;
}

export function getGiftShopInput() {
  return readFileSync(giftShopInput, 'utf-8');
}

export function getLobbyInput() {
  return readFileSync(lobbyInput, 'utf-8');
}

export function getPrintingDepartmentInput() {
  return readFileSync(printingDepartmentInput, 'utf-8');
}
import { GOOGLE_API_KEY, SHEET_ID, SHEET_RANGE } from '../config';

export type SheetRow = string[];

export async function fetchSheetData(): Promise<SheetRow[]> {
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${encodeURIComponent(SHEET_RANGE)}?key=${GOOGLE_API_KEY}`;

  const response = await fetch(url);

  if (!response.ok) {
    const json = await response.json().catch(() => ({}));
    throw new Error(json?.error?.message ?? `Sheets API error: ${response.status}`);
  }

  const json = await response.json();
  return (json.values as SheetRow[]) ?? [];
}

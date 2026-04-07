/**
 * Виджеты Google Sheets / Apps Script.
 * Значения по умолчанию захардкожены; env NEXT_PUBLIC_* при наличии переопределяют.
 */

const HARDCODED = {
  sheetId: '19foqfHL7k9znua1ll3PjYVlsiQ1xnMTdVo59MH2yUZI',
  bookingsGid: '817744014',
  scriptUrl:
    'https://script.google.com/macros/s/AKfycbz0PcEABNO23eo-VJdl-rHtFWIbG0Y4146kNwsl0iiPNLtUEnBQluyhb1z6w40pvf4IIg/exec?date=2025-12-24',
} as const;

export type VelvetSheetWidget =
  | { type: 'script'; title: string; scriptUrl: string }
  | { type: 'sheet'; title: string; gid: string; sheetId?: string };

export function getVelvetSpaResolvedSheetId(): string {
  return process.env.NEXT_PUBLIC_VELVET_SPA_SHEET_ID?.trim() || HARDCODED.sheetId;
}

export function getVelvetSpaSheetWidgets(): VelvetSheetWidget[] {
  const widgets: VelvetSheetWidget[] = [];

  const scriptUrl =
    process.env.NEXT_PUBLIC_VELVET_SPA_SCRIPT_URL?.trim() || HARDCODED.scriptUrl;
  if (scriptUrl) {
    widgets.push({
      type: 'script',
      title: 'Availability',
      scriptUrl,
    });
  }

  const sheetId = getVelvetSpaResolvedSheetId();
  const bookingsGid =
    process.env.NEXT_PUBLIC_VELVET_SPA_BOOKINGS_GID?.trim() || HARDCODED.bookingsGid;
  if (sheetId && bookingsGid) {
    widgets.push({
      type: 'sheet',
      title: 'Bookings',
      gid: bookingsGid,
      sheetId,
    });
  }

  return widgets;
}

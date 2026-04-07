/**
 * Виджеты Google Sheets / Apps Script только из env — без ID и URL в коде.
 */
export type VelvetSheetWidget =
  | { type: 'script'; title: string; scriptUrl: string }
  | { type: 'sheet'; title: string; gid: string; sheetId?: string };

export function getVelvetSpaSheetWidgets(): VelvetSheetWidget[] {
  const widgets: VelvetSheetWidget[] = [];

  const scriptUrl = process.env.NEXT_PUBLIC_VELVET_SPA_SCRIPT_URL;
  if (scriptUrl?.trim()) {
    widgets.push({
      type: 'script',
      title: 'Availability',
      scriptUrl: scriptUrl.trim(),
    });
  }

  const sheetId = process.env.NEXT_PUBLIC_VELVET_SPA_SHEET_ID?.trim();
  const bookingsGid = process.env.NEXT_PUBLIC_VELVET_SPA_BOOKINGS_GID?.trim();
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

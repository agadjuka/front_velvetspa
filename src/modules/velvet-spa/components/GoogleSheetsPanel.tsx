'use client';

import { GoogleSheetEmbed } from './GoogleSheetEmbed';
import { GoogleScriptWidget } from './GoogleScriptWidget';
import { getVelvetSpaResolvedSheetId, getVelvetSpaSheetWidgets } from '../getSheetWidgets';

export function GoogleSheetsPanel() {
  const defaultSheetId = getVelvetSpaResolvedSheetId();
  const widgets = getVelvetSpaSheetWidgets();

  const getEditUrl = (gid: string, widgetSheetId?: string) => {
    const sheetId = widgetSheetId || defaultSheetId;
    return `https://docs.google.com/spreadsheets/d/${sheetId}/edit#gid=${gid}`;
  };

  if (widgets.length === 0) {
    return (
      <div
        id="tour-widgets-desktop"
        className="flex flex-col gap-4 overflow-y-auto h-full scrollbar-custom pr-3 text-sm text-zinc-500"
      >
        <p>Add spreadsheet widgets via environment variables (see README or deployment docs).</p>
      </div>
    );
  }

  return (
    <div id="tour-widgets-desktop" className="flex flex-col gap-6 overflow-y-auto h-full scrollbar-custom pr-3">
      {widgets.map((widget, index) => {
        const isFirstWidget = index === 0;
        const heightClass = isFirstWidget ? 'h-[450px]' : 'h-[220px]';

        const isFirstScriptWidget =
          widget.type === 'script' && widgets.slice(0, index).every((w) => w.type !== 'script');

        if (widget.type === 'script') {
          return (
            <GoogleScriptWidget
              key={`script-${index}`}
              scriptUrl={widget.scriptUrl}
              scale={0.6}
              className={`${heightClass} shrink-0 w-full`}
              title={widget.title}
              isFirstScriptWidget={isFirstScriptWidget}
            />
          );
        }

        const widgetSheetId = 'sheetId' in widget ? widget.sheetId : undefined;
        const actualSheetId = widgetSheetId || defaultSheetId;

        return (
          <GoogleSheetEmbed
            key={widget.gid}
            sheetId={actualSheetId}
            gid={widget.gid}
            scale={0.7}
            className={`${heightClass} shrink-0 w-full`}
            href={getEditUrl(widget.gid, widgetSheetId)}
            title={widget.title}
            useCrmIcon={isFirstWidget}
          />
        );
      })}

      <div className="h-4 shrink-0" />
    </div>
  );
}

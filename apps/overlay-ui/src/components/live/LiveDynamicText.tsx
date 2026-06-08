import type { CSSProperties } from 'react';
import type { LiveTextFieldConfig } from '../../config/liveScreenConfig';

type LiveDynamicTextProps = {
  value: string;
  field: LiveTextFieldConfig;
};

export function LiveDynamicText({ value, field }: LiveDynamicTextProps) {
  const style = {
    '--field-left': field.left,
    '--field-top': field.top,
    '--field-width': field.width,
    '--field-height': field.height,
    '--field-font-size': field.fontSize,
    '--field-font-weight': field.fontWeight,
    '--field-color': field.color,
    '--field-text-align': field.textAlign,
  } as CSSProperties;

  return (
    <div className="live-dynamic-text" style={style}>
      {value}
    </div>
  );
}

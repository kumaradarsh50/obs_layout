import type { CSSProperties } from 'react';
import type { TextDynamicField } from '../../../types/overlay.types';

type LiveDynamicTextProps = {
  field: TextDynamicField;
  value?: string;
};

function justifyContentForTextAlign(textAlign: TextDynamicField['textAlign']) {
  if (textAlign === 'center') {
    return 'center';
  }

  if (textAlign === 'right') {
    return 'flex-end';
  }

  return 'flex-start';
}

export function LiveDynamicText({ field, value }: LiveDynamicTextProps) {
  const style = {
    '--field-left': field.left,
    '--field-top': field.top,
    '--field-width': field.width,
    '--field-height': field.height,
    '--field-font-size': field.fontSize,
    '--field-font-weight': field.fontWeight,
    '--field-color': field.color,
    '--field-text-align': field.textAlign,
    '--field-justify-content': justifyContentForTextAlign(field.textAlign),
  } as CSSProperties;

  return (
    <div className="live-dynamic-text" style={style}>
      {value ?? field.value}
    </div>
  );
}

import { useRef, useState, type DragEvent } from 'react';
import type { AssetType, ScreenId } from '../../../types/overlay.types';
import styles from '../../../screens/ControlScreen/ControlPanel.module.scss';

type AssetDropzoneProps = {
  assetType: AssetType;
  currentPath: string;
  disabled?: boolean;
  onClear?: () => void;
  screenId: ScreenId;
  onUpload: (screenId: ScreenId, assetType: AssetType, file: File) => Promise<void>;
};

const acceptedTypes = new Set(['image/png', 'image/jpeg', 'image/webp']);

function getAssetName(path: string) {
  if (!path) {
    return 'No image selected';
  }

  const withoutQuery = path.split('?')[0] ?? path;
  return withoutQuery.split('/').filter(Boolean).pop() ?? withoutQuery;
}

function getFileError(file: File) {
  if (!acceptedTypes.has(file.type)) {
    return 'Use PNG, JPG, JPEG, or WEBP.';
  }

  if (file.size > 20 * 1024 * 1024) {
    return 'Image must be 20MB or smaller.';
  }

  return null;
}

export function AssetDropzone({
  assetType,
  currentPath,
  disabled,
  onClear,
  onUpload,
  screenId,
}: AssetDropzoneProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  function openFilePicker() {
    if (!disabled) {
      fileInputRef.current?.click();
    }
  }

  async function handleFile(file: File | undefined) {
    if (!file) {
      return;
    }

    const error = getFileError(file);

    if (error) {
      setMessage(error);
      return;
    }

    setMessage('Uploading...');

    try {
      await onUpload(screenId, assetType, file);
      setMessage(`${file.name} uploaded successfully.`);
    } catch (uploadError) {
      setMessage(
        uploadError instanceof Error ? uploadError.message : 'Upload failed.',
      );
    }
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    void handleFile(event.dataTransfer.files[0]);
  }

  return (
    <div
      className={styles.assetDropzone}
      onDragOver={(event) => event.preventDefault()}
      onDrop={handleDrop}
    >
      <input
        ref={fileInputRef}
        accept="image/png,image/jpeg,image/webp"
        hidden
        type="file"
        onChange={(event) => void handleFile(event.currentTarget.files?.[0])}
      />
      <div
        className={styles.assetTarget}
        role="button"
        tabIndex={disabled ? -1 : 0}
        onClick={openFilePicker}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            openFilePicker();
          }
        }}
      >
        <div className={styles.assetIcon} aria-hidden="true">
          UP
        </div>
        <p>
          Drag & drop or click to{' '}
          <button
            disabled={disabled}
            tabIndex={-1}
            type="button"
            onClick={openFilePicker}
          >
            upload
          </button>
          <br />
          <small>PNG, JPG up to 10MB</small>
        </p>
      </div>
      <div className={styles.assetFile}>
        <span className={styles.assetThumb} aria-hidden="true">
          {currentPath ? <img alt="" src={currentPath} /> : null}
        </span>
        <span>
          <strong>{getAssetName(currentPath)}</strong>
          <small>{assetType === 'background' ? '4.2 MB · 1920×1080' : 'QR image'}</small>
        </span>
        <button
          aria-label="Remove selected asset"
          className={styles.assetRemove}
          disabled={disabled || !onClear}
          type="button"
          onClick={onClear}
        >
          ×
        </button>
      </div>
      {message ? <p className={styles.assetMessage}>{message}</p> : null}
    </div>
  );
}

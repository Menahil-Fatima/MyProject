import React from "react";

type Props = {
  file: File | null;
  onFileChange: (file: File | null) => void;
  onScan: () => void;
  disabled?: boolean;
};

export default function UploadCard({
  file,
  onFileChange,
  onScan,
  disabled = false
}: Props) {
  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0] || null;
    onFileChange(selected);
  };

  return (
    <div className="card">
      <h2 className="sectionTitle">Upload APK</h2>
      <p className="muted">
        Select any Android APK file to analyze malware family similarity.
      </p>

      <label className="uploadBox">
        <input
          type="file"
          accept=".apk,*/*"
          onChange={handleInput}
          disabled={disabled}
          className="hiddenInput"
        />
        <div className="uploadInner">
          <div className="uploadIcon">📦</div>
          <div className="uploadText">Click here to select APK</div>
          <div className="uploadSubtext">Supports valid APKs even without .apk extension naming patterns</div>
        </div>
      </label>

      {file && (
        <div className="fileInfo">
          <div><strong>File:</strong> {file.name}</div>
          <div><strong>Size:</strong> {(file.size / 1024 / 1024).toFixed(2)} MB</div>
          <div><strong>Status:</strong> Ready to scan</div>
        </div>
      )}

      <button
        className="primaryButton"
        onClick={onScan}
        disabled={!file || disabled}
      >
        {disabled ? "Scanning..." : "Scan Now"}
      </button>
    </div>
  );
}
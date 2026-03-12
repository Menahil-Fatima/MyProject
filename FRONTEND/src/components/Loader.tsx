import React from "react";

const demoSteps = [
  "Uploading APK...",
  "Extracting classes.dex...",
  "Generating grayscale image...",
  "Generating embedding...",
  "Comparing with support families...",
  "Preparing final prediction..."
];

export default function Loader() {
  return (
    <div className="card">
      <h2 className="sectionTitle">Processing</h2>

      <div className="loaderWrap">
        <div className="spinner" />
        <p className="loaderText">Scanning malware sample...</p>
      </div>

      <div className="stepList">
        {demoSteps.map((step, index) => (
          <div className="stepRow" key={index}>
            <span className="stepDot" />
            <span>{step}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
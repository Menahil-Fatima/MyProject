import React, { useState } from "react";
import UploadCard from "../components/UploadCard";
import Loader from "../components/Loader";
import ResultCard from "../components/ResultCard";
import { scanApk } from "../lib/api";
import { ScanResponse } from "../types/scan";

export default function HomePage() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ScanResponse | null>(null);
  const [error, setError] = useState("");

  const handleScan = async () => {
    if (!file) return;

    try {
      setLoading(true);
      setError("");
      setResult(null);

      const response = await scanApk(file);
      setResult(response);
    } catch (err: any) {
      setError(err?.message || "Something went wrong while scanning.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="container">
        <header className="hero">
          <h1 className="heroTitle">Android Malware Detection Using Few-Shot Learning</h1>
          <p className="heroSubtext">
            Upload a random APK file to generate grayscale malware visualization, compare it
            against support families, and predict the closest malware family.
          </p>
        </header>

        <UploadCard
          file={file}
          onFileChange={setFile}
          onScan={handleScan}
          disabled={loading}
        />

        {loading && <Loader />}

        {error && (
          <div className="card errorCard">
            <h2 className="sectionTitle">Error</h2>
            <p>{error}</p>
          </div>
        )}

        {result && <ResultCard result={result} />}
      </div>
    </div>
  );
}
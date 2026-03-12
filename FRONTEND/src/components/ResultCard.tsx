import React from "react";
import { ScanResponse } from "../types/scan";
import SimilarityBars from "./SimilarityBars";
import ImagePreview from "./ImagePreview";

type Props = {
  result: ScanResponse;
};

export default function ResultCard({ result }: Props) {
  return (
    <div className="card resultCard">
      <div className="resultHeader">
        <div>
          <h2 className="sectionTitle">Scan Result</h2>
          <p className="muted">Processed file: {result.file_name}</p>
        </div>

        <div className={`badge ${result.predicted_label === "benign" ? "badgeSafe" : "badgeDanger"}`}>
          {result.predicted_label.toUpperCase()}
        </div>
      </div>

      <div className="resultGrid">
        <div className="metricBox">
          <div className="metricLabel">Predicted Family</div>
          <div className="metricValue">{result.predicted_family}</div>
        </div>

        <div className="metricBox">
          <div className="metricLabel">Confidence</div>
          <div className="metricValue">{result.confidence.toFixed(2)}%</div>
        </div>

        <div className="metricBox">
          <div className="metricLabel">Danger Score</div>
          <div className="metricValue">{result.danger_score.toFixed(2)}%</div>
        </div>

        <div className="metricBox">
          <div className="metricLabel">Model</div>
          <div className="metricValue smallMetric">{result.model_name}</div>
        </div>
      </div>

      <div className="dangerWrap">
        <div className="barLabelRow">
          <span className="familyName">Danger Meter</span>
          <span className="familyPercent">{result.danger_score.toFixed(2)}%</span>
        </div>
        <div className="barTrack">
          <div
            className="barFill"
            style={{ width: `${Math.max(0, Math.min(100, result.danger_score))}%` }}
          />
        </div>
      </div>

      <SimilarityBars familyMatches={result.family_matches} />
      <ImagePreview imageUrl={result.grayscale_image_url} />

      <div className="stepsCard">
        <h3 className="subTitle">Processing Steps</h3>
        {result.processing_steps.map((step, index) => (
          <div key={index} className="stepRow">
            <span className="stepDot doneDot" />
            <span>{step}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
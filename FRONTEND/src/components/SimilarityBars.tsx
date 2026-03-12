import React from "react";

type Props = {
  familyMatches: { [key: string]: number };
};

export default function SimilarityBars({ familyMatches }: Props) {
  const entries = Object.entries(familyMatches).sort((a, b) => b[1] - a[1]);

  return (
    <div className="similarityWrap">
      <h3 className="subTitle">Family Match Percentages</h3>

      {entries.map(([family, value]) => (
        <div className="barGroup" key={family}>
          <div className="barLabelRow">
            <span className="familyName">{family}</span>
            <span className="familyPercent">{value.toFixed(2)}%</span>
          </div>
          <div className="barTrack">
            <div className="barFill" style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}
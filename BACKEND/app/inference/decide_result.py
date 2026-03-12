from typing import Dict

from app.constants import MALWARE_FAMILIES


def distances_to_match_percentages(distance_scores: Dict[str, float]) -> Dict[str, float]:
    """
    Lower distance = higher similarity.
    Convert distances into normalized percentage matches.
    """
    if not distance_scores:
        return {}

    max_d = max(distance_scores.values())
    min_d = min(distance_scores.values())

    if max_d == min_d:
        return {k: 100.0 / len(distance_scores) for k in distance_scores}

    raw_similarity = {}
    for family, d in distance_scores.items():
        sim = max_d - d
        raw_similarity[family] = sim

    total = sum(raw_similarity.values())
    if total == 0:
        return {k: 0.0 for k in distance_scores}

    percentages = {
        family: round((sim / total) * 100, 2)
        for family, sim in raw_similarity.items()
    }

    return percentages


def decide_prediction(distance_scores: Dict[str, float]):
    if not distance_scores:
        raise ValueError("No distance scores available.")

    predicted_family = min(distance_scores, key=distance_scores.get)
    matches = distances_to_match_percentages(distance_scores)

    confidence = matches.get(predicted_family, 0.0)

    malware_matches = [matches.get(f, 0.0) for f in MALWARE_FAMILIES]
    danger_score = round(max(malware_matches) if malware_matches else 0.0, 2)

    predicted_label = "benign" if predicted_family == "benign" else "malware"

    return {
        "predicted_family": predicted_family,
        "predicted_label": predicted_label,
        "confidence": round(confidence, 2),
        "danger_score": danger_score,
        "family_matches": matches,
    }
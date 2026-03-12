import os
import pickle
from typing import Dict, List

import numpy as np

from app.settings import SUPPORT_EMBEDDINGS_PATH


def load_support_embeddings() -> Dict[str, List[dict]]:
    if not os.path.isfile(SUPPORT_EMBEDDINGS_PATH):
        raise FileNotFoundError(
            f"Support embeddings file not found: {SUPPORT_EMBEDDINGS_PATH}"
        )

    with open(SUPPORT_EMBEDDINGS_PATH, "rb") as f:
        db = pickle.load(f)

    return db


def absolute_distance(a: np.ndarray, b: np.ndarray) -> float:
    return float(np.mean(np.abs(a - b)))


def compare_with_support(query_embedding: np.ndarray) -> Dict[str, float]:
    db = load_support_embeddings()
    family_scores = {}

    for family, items in db.items():
        if not items:
            continue

        distances = []
        for item in items:
            support_emb = np.array(item["embedding"], dtype=np.float32)
            d = absolute_distance(query_embedding, support_emb)
            distances.append(d)

        avg_distance = float(np.mean(distances))
        family_scores[family] = avg_distance

    return family_scores
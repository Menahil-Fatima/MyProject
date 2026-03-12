import os
import pickle
from collections import defaultdict

from app.constants import ALL_FAMILIES
from app.inference.make_embedding import load_model, make_embedding
from app.settings import SUPPORT_SET_DIR, SUPPORT_EMBEDDINGS_PATH, SUPPORT_EMBEDDINGS_DIR


def ensure_dir(path: str):
    os.makedirs(path, exist_ok=True)


def save_support_embeddings():
    ensure_dir(SUPPORT_EMBEDDINGS_DIR)

    model = load_model()

    support_db = defaultdict(list)

    for family in ALL_FAMILIES:
        family_dir = os.path.join(SUPPORT_SET_DIR, family)

        if not os.path.isdir(family_dir):
            print(f"[WARNING] Support folder missing: {family_dir}")
            continue

        images = [
            f for f in os.listdir(family_dir)
            if f.lower().endswith(".png")
        ]

        print(f"\nProcessing support family: {family}")
        print(f"Images found: {len(images)}")

        for image_name in images:
            image_path = os.path.join(family_dir, image_name)

            try:
                emb = make_embedding(image_path, model)
                support_db[family].append({
                    "image_name": image_name,
                    "embedding": emb.numpy(),
                })
                print(f"[OK] {image_name}")
            except Exception as e:
                print(f"[FAILED] {image_name}: {e}")

    with open(SUPPORT_EMBEDDINGS_PATH, "wb") as f:
        pickle.dump(dict(support_db), f)

    print("\nSupport embeddings saved at:")
    print(SUPPORT_EMBEDDINGS_PATH)


if __name__ == "__main__":
    save_support_embeddings()
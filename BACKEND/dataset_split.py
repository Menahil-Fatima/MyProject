import os
import shutil
import random

# =========================
# SETTINGS
# =========================

SOURCE_DIR = "data/grayscale_images"

TRAIN_DIR = "data/train_images"
SUPPORT_DIR = "data/support_set"
TEST_DIR = "data/test_images"

TRAIN_FAMILIES = ["benign", "banking", "smsware"]
ALL_FAMILIES = ["benign", "banking", "smsware", "adware", "riskware"]

TRAIN_COUNT = 10
SUPPORT_COUNT = 5
TEST_COUNT = 5


def ensure_dir(path):
    os.makedirs(path, exist_ok=True)


def copy_files(files, src_dir, dst_dir):
    ensure_dir(dst_dir)

    for f in files:
        src = os.path.join(src_dir, f)
        dst = os.path.join(dst_dir, f)

        shutil.copy(src, dst)


def main():

    print("\n========== DATASET SPLIT START ==========\n")

    for family in ALL_FAMILIES:

        family_src = os.path.join(SOURCE_DIR, family)

        images = [
            f for f in os.listdir(family_src)
            if f.endswith(".png")
        ]

        random.shuffle(images)

        print(f"\nProcessing: {family}")
        print("Total images:", len(images))

        # TRAIN CLASSES
        if family in TRAIN_FAMILIES:

            train = images[:TRAIN_COUNT]
            support = images[TRAIN_COUNT:TRAIN_COUNT + SUPPORT_COUNT]
            test = images[TRAIN_COUNT + SUPPORT_COUNT:
                          TRAIN_COUNT + SUPPORT_COUNT + TEST_COUNT]

        # UNSEEN CLASSES
        else:

            train = []
            support = images[:10]
            test = images[10:20]

        # COPY FILES
        copy_files(train, family_src, os.path.join(TRAIN_DIR, family))
        copy_files(support, family_src, os.path.join(SUPPORT_DIR, family))
        copy_files(test, family_src, os.path.join(TEST_DIR, family))

        print("Train:", len(train))
        print("Support:", len(support))
        print("Test:", len(test))

    print("\n========== DATASET SPLIT DONE ==========\n")


if __name__ == "__main__":
    main()
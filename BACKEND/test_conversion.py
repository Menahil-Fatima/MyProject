import os
from app.preprocessing.apk_pipeline import apk_to_image_pipeline


def main():

    apk_path = r"data\raw_apks\adware\0ac36a24aa3dd7e8bd7f009ab6115481812ed053c8b81967b0796a8d2f098b73.8bb6e1fad7c2034dc0a3121a33db4fb0"

    temp_dir = r"temp"

    output_image_path = r"output/sample_resized.png"

    result = apk_to_image_pipeline(
        apk_path=apk_path,
        temp_dir=temp_dir,
        output_image_path=output_image_path,
        final_size=(300, 300),
    )

    print("Conversion successful.")
    print("Saved image:", result)


if __name__ == "__main__":
    main()
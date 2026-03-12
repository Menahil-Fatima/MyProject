import React from "react";

type Props = {
  imageUrl: string;
};

export default function ImagePreview({ imageUrl }: Props) {
  return (
    <div className="imagePreviewCard">
      <h3 className="subTitle">Generated Grayscale Image</h3>
      <img src={imageUrl} alt="Generated grayscale preview" className="previewImage" />
    </div>
  );
}
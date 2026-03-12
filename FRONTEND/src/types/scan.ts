export type FamilyMatches = {
  [key: string]: number;
};

export type ScanResponse = {
  success: boolean;
  file_name: string;
  predicted_family: string;
  predicted_label: string;
  confidence: number;
  danger_score: number;
  model_name: string;
  grayscale_image_url: string;
  family_matches: FamilyMatches;
  processing_steps: string[];
};
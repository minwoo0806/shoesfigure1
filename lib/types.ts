export type ToeShape = "standard" | "egyptian" | "greek" | "wide";

export type ArchType = "flat" | "normal" | "high";

export type HeelWidth = "narrow" | "normal" | "wide";

export type FootCondition = "none" | "bunion" | "sensitive" | "swelling";

export type FitPreference = "snug" | "regular" | "roomy";

export type Gender = "female" | "male" | "non-binary" | "undisclosed";

export type ShoeCategory = "sneaker" | "running" | "dress" | "boot" | "sandal";

export type SizeSystem = "KR" | "US" | "EU";

export type BrandId = "nike" | "adidas" | "new-balance";

export type FootMeasurements = {
  gender: Gender;
  age: number;
  length: number;
  width: number;
  instepHeight: number;
  toeShape: ToeShape;
  archType: ArchType;
  heelWidth: HeelWidth;
  footCondition: FootCondition;
  preference: FitPreference;
};

export type SizeOption = {
  id: string;
  label: string;
  system: SizeSystem;
  value: string;
  fitLength: number;
  internalWidth: number;
  instepRoom: number;
  recommendedFitAllowance: [number, number];
  recommendedWidthAllowance: [number, number];
  recommendedInstepAllowance: [number, number];
};

export type ShoeModel = {
  id: string;
  brandId: BrandId;
  brandName: string;
  name: string;
  category: ShoeCategory;
  toeBoxShape: string;
  lastType: string;
  materialStretch: string;
  fitNotes: string;
  sizes: SizeOption[];
};

export type FitRating = "good" | "caution" | "poor";

export type SpaceResult = {
  length: number;
  width: number;
  instep: number;
};

export type DiscomfortScores = {
  toeBox: number;
  forefoot: number;
  instep: number;
  heel: number;
};

export type FitResult = {
  spaces: SpaceResult;
  scores: DiscomfortScores;
  overallScore: number;
  rating: FitRating;
  recommendation: string;
  highlights: string[];
};

export type WishlistItem = {
  id: string;
  modelId: string;
  brandName: string;
  modelName: string;
  category: ShoeCategory;
  sizeLabel: string;
  fitScore: number;
  rating: FitRating;
  spaces: SpaceResult;
  savedAt: string;
};

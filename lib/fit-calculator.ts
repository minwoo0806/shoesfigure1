import type {
  DiscomfortScores,
  FitPreference,
  FitRating,
  FitResult,
  FootMeasurements,
  Gender,
  SizeOption,
  ToeShape,
} from "@/lib/types";

const preferenceAdjustment: Record<FitPreference, number> = {
  snug: -2,
  regular: 0,
  roomy: 3,
};

const toeShapeAdjustment: Record<ToeShape, number> = {
  standard: 0,
  egyptian: 1,
  greek: 2,
  wide: 3,
};

const genderWidthAdjustment: Record<Gender, number> = {
  female: 0,
  male: 1,
  "non-binary": 0,
  undisclosed: 0,
};

const archInstepAdjustment: Record<FootMeasurements["archType"], number> = {
  flat: -1,
  normal: 0,
  high: 4,
};

const conditionSensitivity: Record<FootMeasurements["footCondition"], number> = {
  none: 0,
  bunion: 10,
  sensitive: 8,
  swelling: 12,
};

function clamp(value: number, min = 0, max = 100) {
  return Math.min(Math.max(value, min), max);
}

function scoreAllowance(space: number, recommended: [number, number]) {
  const [min, max] = recommended;

  if (space < min) {
    return clamp(55 + (min - space) * 8);
  }

  if (space > max) {
    return clamp(25 + (space - max) * 5);
  }

  return clamp(Math.abs(space - (min + max) / 2) * 4);
}

function getRating(overallScore: number): FitRating {
  if (overallScore < 30) {
    return "good";
  }

  if (overallScore < 60) {
    return "caution";
  }

  return "poor";
}

function getAgeSensitivity(age: number) {
  if (age <= 19) {
    return 4;
  }

  if (age >= 50) {
    return 8;
  }

  return 0;
}

function buildHighlights(
  scores: DiscomfortScores,
  spaces: FitResult["spaces"],
  foot: FootMeasurements,
) {
  const highlights: string[] = [];

  if (scores.toeBox >= 55) {
    highlights.push(
      spaces.length < 0
        ? "선택한 사이즈의 착용 기준 길이가 발 길이보다 짧습니다."
        : "착용 기준 길이에 비해 발이 작아 뒤꿈치 들림이 생길 수 있습니다.",
    );
  }

  if (scores.forefoot >= 55) {
    highlights.push(
      spaces.width < 2
        ? "발볼 공간이 좁아 새끼발가락과 엄지 관절 압박 가능성이 있습니다."
        : "발볼 여유가 커서 좌우 흔들림이 느껴질 수 있습니다.",
    );
  }

  if (scores.instep >= 55) {
    highlights.push(
      spaces.instep < 2
        ? "발등 공간이 낮아 끈 조임 부위가 불편할 수 있습니다."
        : "발등 여유가 커서 고정감이 약할 수 있습니다.",
    );
  }

  if (scores.heel >= 55) {
    highlights.push("전체 여유가 커 뒤꿈치가 들리거나 마찰이 생길 수 있습니다.");
  }

  if (foot.archType === "flat") {
    highlights.push("평발 성향은 장시간 착용 시 중족부 지지감과 발볼 압박을 함께 확인하는 것이 좋습니다.");
  }

  if (foot.archType === "high") {
    highlights.push("높은 아치는 발등 압박과 끈 조임 부위의 불편 가능성을 더 높게 반영했습니다.");
  }

  if (foot.heelWidth === "narrow" && scores.heel >= 35) {
    highlights.push("좁은 뒤꿈치 성향은 길이 여유가 클 때 뒤꿈치 들림이 더 쉽게 느껴질 수 있습니다.");
  }

  if (foot.footCondition === "bunion") {
    highlights.push("무지외반/엄지 관절 민감도를 고려해 발볼 압박 점수를 더 보수적으로 계산했습니다.");
  }

  if (foot.footCondition === "sensitive") {
    highlights.push("압박·마찰 민감도를 반영해 전체 불편 가능성을 조금 더 높게 봤습니다.");
  }

  if (foot.footCondition === "swelling") {
    highlights.push("오후 부종 가능성을 고려해 발볼과 발등 여유를 더 넉넉하게 평가했습니다.");
  }

  if (foot.age <= 19) {
    highlights.push("성장기 사용자는 발 길이 변화 가능성을 고려해 주기적인 재측정이 좋습니다.");
  }

  if (foot.age >= 50) {
    highlights.push("연령 특성상 압박과 마찰 민감도를 조금 더 높게 반영했습니다.");
  }

  if (highlights.length === 0) {
    highlights.push("입력한 치수 기준으로 주요 부위의 여유가 권장 범위에 가깝습니다.");
  }

  return highlights;
}

export function calculateFit(
  foot: FootMeasurements,
  size: SizeOption,
): FitResult {
  const desiredAdjustment = preferenceAdjustment[foot.preference];
  const toeAdjustment = toeShapeAdjustment[foot.toeShape];
  const ageSensitivity = getAgeSensitivity(foot.age);
  const widthAdjustment = genderWidthAdjustment[foot.gender];
  const archAdjustment = archInstepAdjustment[foot.archType];
  const conditionAdjustment = conditionSensitivity[foot.footCondition];
  const swellingSpaceAdjustment = foot.footCondition === "swelling" ? 2 : 0;
  const bunionPenalty = foot.footCondition === "bunion" ? 8 : 0;
  const flatFootPenalty = foot.archType === "flat" ? 4 : 0;
  const narrowHeelPenalty = foot.heelWidth === "narrow" ? 12 : 0;
  const wideHeelPenalty = foot.heelWidth === "wide" ? 5 : 0;

  const spaces = {
    length: size.fitLength - foot.length,
    width: size.internalWidth - foot.width,
    instep: size.instepRoom - foot.instepHeight,
  };

  const adjustedLengthRange: [number, number] = [
    size.recommendedFitAllowance[0] + desiredAdjustment + toeAdjustment,
    size.recommendedFitAllowance[1] + desiredAdjustment + toeAdjustment,
  ];

  const scores: DiscomfortScores = {
    toeBox: clamp(scoreAllowance(spaces.length, adjustedLengthRange) + ageSensitivity),
    forefoot: clamp(
      scoreAllowance(spaces.width, [
        size.recommendedWidthAllowance[0] + widthAdjustment + swellingSpaceAdjustment,
        size.recommendedWidthAllowance[1] + widthAdjustment + swellingSpaceAdjustment,
      ]) +
        ageSensitivity +
        conditionAdjustment +
        bunionPenalty +
        flatFootPenalty,
    ),
    instep: clamp(
      scoreAllowance(spaces.instep, [
        size.recommendedInstepAllowance[0] + archAdjustment + swellingSpaceAdjustment,
        size.recommendedInstepAllowance[1] + archAdjustment + swellingSpaceAdjustment,
      ]) +
        ageSensitivity +
        conditionAdjustment,
    ),
    heel: clamp(
      (spaces.length > adjustedLengthRange[1]
        ? 35 + (spaces.length - adjustedLengthRange[1]) * 6
        : 0) +
        narrowHeelPenalty +
        wideHeelPenalty,
    ),
  };

  const overallScore = Math.round(
    scores.toeBox * 0.35 +
      scores.forefoot * 0.3 +
      scores.instep * 0.2 +
      scores.heel * 0.15,
  );
  const rating = getRating(overallScore);
  const highlights = buildHighlights(scores, spaces, foot);

  const recommendation =
    rating === "good"
      ? "현재 선택은 프로토타입 기준으로 잘 맞을 가능성이 높습니다."
      : rating === "caution"
        ? "착용감 선호에 따라 반 사이즈 또는 폭 옵션을 비교해 보세요."
        : "불편 가능성이 높습니다. 다른 사이즈나 더 넓은 라스트를 권장합니다.";

  return {
    spaces,
    scores,
    overallScore,
    rating,
    recommendation,
    highlights,
  };
}

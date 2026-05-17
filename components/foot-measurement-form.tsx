"use client";

import type {
  ArchType,
  FootCondition,
  FootMeasurements,
  FitPreference,
  Gender,
  HeelWidth,
  ToeShape,
} from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";

type FootMeasurementFormProps = {
  value: FootMeasurements;
  onChange: (value: FootMeasurements) => void;
  onNext: () => void;
};

const toeShapeLabels: Record<ToeShape, string> = {
  standard: "일반형",
  egyptian: "엄지긴형",
  greek: "검지긴형",
  wide: "넓은형",
};

const archTypeLabels: Record<ArchType, string> = {
  flat: "평발",
  normal: "보통 아치",
  high: "높은 아치",
};

const heelWidthLabels: Record<HeelWidth, string> = {
  narrow: "좁은 뒤꿈치",
  normal: "보통 뒤꿈치",
  wide: "넓은 뒤꿈치",
};

const footConditionLabels: Record<FootCondition, string> = {
  none: "해당 없음",
  bunion: "무지외반/엄지 관절 민감",
  sensitive: "압박·마찰에 민감",
  swelling: "오후 부종/붓기 있음",
};

const preferenceLabels: Record<FitPreference, string> = {
  snug: "딱 맞게",
  regular: "보통",
  roomy: "여유 있게",
};

const genderLabels: Record<Gender, string> = {
  female: "여성",
  male: "남성",
  "non-binary": "논바이너리",
  undisclosed: "선택 안 함",
};

export function FootMeasurementForm({
  value,
  onChange,
  onNext,
}: FootMeasurementFormProps) {
  const updateNumber = (key: keyof Pick<FootMeasurements, "age" | "length" | "width" | "instepHeight">) =>
    (nextValue: string) => {
      const parsed = Number(nextValue);
      onChange({ ...value, [key]: Number.isNaN(parsed) ? 0 : parsed });
    };

  return (
    <Card className="border-0 shadow-xl shadow-slate-200/80">
      <CardHeader>
        <p className="text-sm font-medium text-muted-foreground">Step 1</p>
        <CardTitle className="text-2xl">발 치수를 입력하세요</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label>성별</Label>
            <Select
              value={value.gender}
              onValueChange={(gender: Gender) => onChange({ ...value, gender })}
            >
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(genderLabels).map(([key, label]) => (
                  <SelectItem key={key} value={key}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="age">나이 (만)</Label>
            <Input
              id="age"
              min={10}
              max={80}
              type="number"
              value={value.age}
              onChange={(event) => updateNumber("age")(event.target.value)}
            />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="space-y-2">
            <Label htmlFor="length">발 길이 (mm)</Label>
            <Input
              id="length"
              min={180}
              max={330}
              type="number"
              value={value.length}
              onChange={(event) => updateNumber("length")(event.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="width">발볼 (mm)</Label>
            <Input
              id="width"
              min={70}
              max={130}
              type="number"
              value={value.width}
              onChange={(event) => updateNumber("width")(event.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="instep">발등 높이 (mm)</Label>
            <Input
              id="instep"
              min={40}
              max={90}
              type="number"
              value={value.instepHeight}
              onChange={(event) =>
                updateNumber("instepHeight")(event.target.value)
              }
            />
          </div>
        </div>

        <div className="space-y-3 rounded-2xl bg-slate-50 p-4">
          <div className="flex items-center justify-between gap-4">
            <Label>발볼 빠른 조정</Label>
            <span className="text-sm text-muted-foreground">{value.width}mm</span>
          </div>
          <Slider
            min={70}
            max={130}
            step={1}
            value={[value.width]}
            onValueChange={([width]) => onChange({ ...value, width })}
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label>발가락 형태</Label>
            <Select
              value={value.toeShape}
              onValueChange={(toeShape: ToeShape) =>
                onChange({ ...value, toeShape })
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(toeShapeLabels).map(([key, label]) => (
                  <SelectItem key={key} value={key}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>발 아치</Label>
            <Select
              value={value.archType}
              onValueChange={(archType: ArchType) =>
                onChange({ ...value, archType })
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(archTypeLabels).map(([key, label]) => (
                  <SelectItem key={key} value={key}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>뒤꿈치 폭</Label>
            <Select
              value={value.heelWidth}
              onValueChange={(heelWidth: HeelWidth) =>
                onChange({ ...value, heelWidth })
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(heelWidthLabels).map(([key, label]) => (
                  <SelectItem key={key} value={key}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>발 특이사항</Label>
            <Select
              value={value.footCondition}
              onValueChange={(footCondition: FootCondition) =>
                onChange({ ...value, footCondition })
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(footConditionLabels).map(([key, label]) => (
                  <SelectItem key={key} value={key}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>착용 선호감</Label>
            <Select
              value={value.preference}
              onValueChange={(preference: FitPreference) =>
                onChange({ ...value, preference })
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(preferenceLabels).map(([key, label]) => (
                  <SelectItem key={key} value={key}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button className="w-full" size="lg" onClick={onNext}>
          신발 선택으로 이동
        </Button>
      </CardContent>
    </Card>
  );
}

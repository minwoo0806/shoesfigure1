"use client";

import { shoeBrands, shoeCategoryLabels, shoeModels } from "@/lib/shoe-data";
import type {
  BrandId,
  ShoeCategory,
  ShoeModel,
  SizeOption,
  SizeSystem,
} from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type ShoeSelectorProps = {
  selectedBrandId: BrandId;
  selectedCategory: ShoeCategory;
  selectedModelId: string;
  selectedSizeId: string;
  selectedSizeSystem: SizeSystem;
  onBrandChange: (brandId: BrandId) => void;
  onCategoryChange: (category: ShoeCategory) => void;
  onModelChange: (model: ShoeModel) => void;
  onSizeSystemChange: (system: SizeSystem) => void;
  onSizeChange: (size: SizeOption) => void;
};

const sizeSystemLabels: Record<SizeSystem, string> = {
  KR: "한국 mm",
  US: "US",
  EU: "EU",
};

export function ShoeSelector({
  selectedBrandId,
  selectedCategory,
  selectedModelId,
  selectedSizeId,
  selectedSizeSystem,
  onBrandChange,
  onCategoryChange,
  onModelChange,
  onSizeSystemChange,
  onSizeChange,
}: ShoeSelectorProps) {
  const brandModels = shoeModels.filter(
    (model) => model.brandId === selectedBrandId,
  );
  const availableCategories = Array.from(
    new Set(brandModels.map((model) => model.category)),
  );
  const categoryModels = brandModels.filter(
    (model) => model.category === selectedCategory,
  );
  const selectedModel =
    categoryModels.find((model) => model.id === selectedModelId) ??
    categoryModels[0] ??
    brandModels[0];
  const sizesForSystem = selectedModel.sizes.filter(
    (size) => size.system === selectedSizeSystem,
  );
  const selectedSize =
    sizesForSystem.find((size) => size.id === selectedSizeId) ?? sizesForSystem[0];

  return (
    <Card className="border-0 shadow-xl shadow-slate-200/80">
      <CardHeader>
        <p className="text-sm font-medium text-muted-foreground">Step 2</p>
        <CardTitle className="text-2xl">신발을 선택하세요</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="space-y-2">
            <Label>브랜드</Label>
            <Select
              value={selectedBrandId}
              onValueChange={(brandId: BrandId) => onBrandChange(brandId)}
            >
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {shoeBrands.map((brand) => (
                  <SelectItem key={brand.id} value={brand.id}>
                    {brand.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>신발 종류</Label>
            <Select
              value={selectedCategory}
              onValueChange={(category: ShoeCategory) =>
                onCategoryChange(category)
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {availableCategories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {shoeCategoryLabels[category]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>모델</Label>
            <Select
              value={selectedModel.id}
              onValueChange={(modelId) => {
                const nextModel =
                  categoryModels.find((model) => model.id === modelId) ??
                  selectedModel;
                onModelChange(nextModel);
              }}
            >
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categoryModels.map((model) => (
                  <SelectItem key={model.id} value={model.id}>
                    {model.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label>사이즈 체계</Label>
            <Select
              value={selectedSizeSystem}
              onValueChange={(system: SizeSystem) => onSizeSystemChange(system)}
            >
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(sizeSystemLabels).map(([key, label]) => (
                  <SelectItem key={key} value={key}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>사이즈</Label>
            <Select
              value={selectedSize.id}
              onValueChange={(sizeId) => {
                const nextSize =
                  sizesForSystem.find((size) => size.id === sizeId) ??
                  selectedSize;
                onSizeChange(nextSize);
              }}
            >
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {sizesForSystem.map((size) => (
                  <SelectItem key={size.id} value={size.id}>
                    {size.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="rounded-2xl bg-slate-50 p-4 text-sm text-muted-foreground">
          <p className="font-medium text-foreground">
            {selectedModel.brandName} {selectedModel.name}
          </p>
          <p>{selectedModel.fitNotes}</p>
          <dl className="mt-3 grid gap-2 sm:grid-cols-2">
            <div>
              <dt className="text-xs text-muted-foreground">앞코 형태</dt>
              <dd className="font-medium text-foreground">
                {selectedModel.toeBoxShape}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">라스트</dt>
              <dd className="font-medium text-foreground">
                {selectedModel.lastType}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">소재 신축성</dt>
              <dd className="font-medium text-foreground">
                {selectedModel.materialStretch}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">데이터 성격</dt>
              <dd className="font-medium text-foreground">프로토타입 추정치</dd>
            </div>
          </dl>
          <p className="mt-3">
            착용 기준: 권장 발 길이 {selectedSize.fitLength}mm · 내부 폭{" "}
            {selectedSize.internalWidth}mm · 발등 {selectedSize.instepRoom}mm
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, Ruler, Sparkles } from "lucide-react";

import { FitResultCard } from "@/components/fit-result-card";
import { FitVisualization } from "@/components/fit-visualization";
import { FootMeasurementForm } from "@/components/foot-measurement-form";
import { ShoeSelector } from "@/components/shoe-selector";
import { WishlistCard } from "@/components/wishlist-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { calculateFit } from "@/lib/fit-calculator";
import { shoeCategoryLabels, shoeModels } from "@/lib/shoe-data";
import type {
  BrandId,
  FootMeasurements,
  ShoeCategory,
  ShoeModel,
  SizeSystem,
  WishlistItem,
} from "@/lib/types";

const wishlistStorageKey = "shoestring-wishlist";

const initialFoot: FootMeasurements = {
  gender: "undisclosed",
  age: 25,
  length: 250,
  width: 96,
  instepHeight: 62,
  toeShape: "standard",
  archType: "normal",
  heelWidth: "normal",
  footCondition: "none",
  preference: "regular",
};

function firstSizeFor(model: ShoeModel, system: SizeSystem) {
  return model.sizes.find((size) => size.system === system) ?? model.sizes[0];
}

function firstModelFor(brandId: BrandId, category?: ShoeCategory) {
  return (
    shoeModels.find(
      (model) =>
        model.brandId === brandId && (!category || model.category === category),
    ) ??
    shoeModels.find((model) => model.brandId === brandId) ??
    shoeModels[0]
  );
}

export default function Home() {
  const [step, setStep] = useState<"measure" | "result">("measure");
  const [foot, setFoot] = useState<FootMeasurements>(initialFoot);
  const [brandId, setBrandId] = useState<BrandId>("nike");
  const [category, setCategory] = useState<ShoeCategory>("sneaker");
  const [sizeSystem, setSizeSystem] = useState<SizeSystem>("KR");
  const [modelId, setModelId] = useState(shoeModels[0].id);
  const [sizeId, setSizeId] = useState(firstSizeFor(shoeModels[0], "KR").id);
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const wishlistLoaded = useRef(false);

  const selectedModel =
    shoeModels.find((model) => model.id === modelId) ?? shoeModels[0];
  const selectedSize = firstSizeFor(selectedModel, sizeSystem);
  const size =
    selectedModel.sizes.find((option) => option.id === sizeId) ?? selectedSize;
  const fitResult = useMemo(() => calculateFit(foot, size), [foot, size]);
  const wishlistItemId = `${selectedModel.id}-${size.id}`;

  useEffect(() => {
    queueMicrotask(() => {
      const savedWishlist = window.localStorage.getItem(wishlistStorageKey);

      if (!savedWishlist) {
        wishlistLoaded.current = true;
        return;
      }

      try {
        setWishlist(JSON.parse(savedWishlist) as WishlistItem[]);
      } catch {
        window.localStorage.removeItem(wishlistStorageKey);
      }

      wishlistLoaded.current = true;
    });
  }, []);

  useEffect(() => {
    if (!wishlistLoaded.current) {
      return;
    }

    window.localStorage.setItem(wishlistStorageKey, JSON.stringify(wishlist));
  }, [wishlist]);

  const handleBrandChange = (nextBrandId: BrandId) => {
    const nextModel = firstModelFor(nextBrandId, category);
    const nextSize = firstSizeFor(nextModel, sizeSystem);

    setBrandId(nextBrandId);
    setCategory(nextModel.category);
    setModelId(nextModel.id);
    setSizeId(nextSize.id);
  };

  const handleCategoryChange = (nextCategory: ShoeCategory) => {
    const nextModel = firstModelFor(brandId, nextCategory);
    const nextSize = firstSizeFor(nextModel, sizeSystem);

    setCategory(nextCategory);
    setModelId(nextModel.id);
    setSizeId(nextSize.id);
  };

  const handleModelChange = (nextModel: ShoeModel) => {
    const nextSize = firstSizeFor(nextModel, sizeSystem);

    setModelId(nextModel.id);
    setSizeId(nextSize.id);
  };

  const handleSizeSystemChange = (nextSystem: SizeSystem) => {
    const nextSize = firstSizeFor(selectedModel, nextSystem);

    setSizeSystem(nextSystem);
    setSizeId(nextSize.id);
  };

  const handleSaveWishlist = () => {
    const nextItem: WishlistItem = {
      id: wishlistItemId,
      modelId: selectedModel.id,
      brandName: selectedModel.brandName,
      modelName: selectedModel.name,
      category: selectedModel.category,
      sizeLabel: size.label,
      fitScore: fitResult.overallScore,
      rating: fitResult.rating,
      spaces: fitResult.spaces,
      savedAt: new Date().toISOString(),
    };

    setWishlist((items) => {
      const withoutCurrent = items.filter((item) => item.id !== nextItem.id);
      return [nextItem, ...withoutCurrent].slice(0, 12);
    });
  };

  const handleRemoveWishlist = (id: string) => {
    setWishlist((items) => items.filter((item) => item.id !== id));
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,#e0f2fe,transparent_34%),linear-gradient(180deg,#f8fafc,#eef2ff)] px-5 py-8 text-slate-950">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <header className="grid gap-6 rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-xl shadow-slate-200/70 backdrop-blur md:grid-cols-[1.2fr_0.8fr] md:p-10">
          <div className="space-y-5">
            <Badge className="w-fit gap-2 bg-slate-900 text-white">
              <Sparkles className="size-3.5" />
              Shoestringprojekt Prototype
            </Badge>
            <div className="space-y-3">
              <h1 className="max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
                숫자로 찾는 완벽한 핏
              </h1>
              <p className="max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
                발 치수, 발 형태, 연령 특성을 입력하고 브랜드별 모델을
                선택하면 부위별 여유 공간과 불편 가능성을 한눈에 확인합니다.
              </p>
            </div>
          </div>

          <div className="grid gap-3 rounded-3xl bg-slate-950 p-5 text-white">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-white/10 p-3">
                <Ruler className="size-6" />
              </div>
              <div>
                <p className="text-sm text-white/60">현재 선택</p>
                <p className="font-medium">
                  {shoeCategoryLabels[category]} · {selectedModel.brandName}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center text-sm">
              <div className="rounded-2xl bg-white/10 p-3">
                <p className="text-white/60">길이</p>
                <p className="text-lg font-semibold">{fitResult.spaces.length}mm</p>
              </div>
              <div className="rounded-2xl bg-white/10 p-3">
                <p className="text-white/60">폭</p>
                <p className="text-lg font-semibold">{fitResult.spaces.width}mm</p>
              </div>
              <div className="rounded-2xl bg-white/10 p-3">
                <p className="text-white/60">발등</p>
                <p className="text-lg font-semibold">{fitResult.spaces.instep}mm</p>
              </div>
            </div>
          </div>
        </header>

        <Tabs value={step} onValueChange={(value) => setStep(value as typeof step)}>
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="measure">1. 치수 입력</TabsTrigger>
            <TabsTrigger value="result">2. 결과 확인</TabsTrigger>
          </TabsList>
        </Tabs>

        {step === "measure" ? (
          <FootMeasurementForm
            value={foot}
            onChange={setFoot}
            onNext={() => setStep("result")}
          />
        ) : (
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-6">
              <Button variant="outline" onClick={() => setStep("measure")}>
                <ArrowLeft className="size-4" />
                치수 다시 입력
              </Button>
              <ShoeSelector
                selectedBrandId={brandId}
                selectedCategory={category}
                selectedModelId={modelId}
                selectedSizeId={size.id}
                selectedSizeSystem={sizeSystem}
                onBrandChange={handleBrandChange}
                onCategoryChange={handleCategoryChange}
                onModelChange={handleModelChange}
                onSizeSystemChange={handleSizeSystemChange}
                onSizeChange={(nextSize) => setSizeId(nextSize.id)}
              />
            </div>

            <div className="space-y-6">
              <FitResultCard result={fitResult} />
              <WishlistCard
                items={wishlist}
                currentItemId={wishlistItemId}
                onSave={handleSaveWishlist}
                onRemove={handleRemoveWishlist}
              />
              <FitVisualization foot={foot} size={size} result={fitResult} />
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

"use client";

import { Heart, Trash2 } from "lucide-react";

import { shoeCategoryLabels } from "@/lib/shoe-data";
import type { FitRating, WishlistItem } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

type WishlistCardProps = {
  items: WishlistItem[];
  currentItemId: string;
  onSave: () => void;
  onRemove: (id: string) => void;
};

const ratingLabels: Record<FitRating, string> = {
  good: "좋음",
  caution: "주의",
  poor: "불편 가능성 높음",
};

export function WishlistCard({
  items,
  currentItemId,
  onSave,
  onRemove,
}: WishlistCardProps) {
  const isSaved = items.some((item) => item.id === currentItemId);

  return (
    <Card className="border-0 shadow-xl shadow-slate-200/80">
      <CardHeader className="space-y-3">
        <div className="flex items-center justify-between gap-4">
          <CardTitle className="text-2xl">찜한 모델</CardTitle>
          <Badge variant="secondary">{items.length}개</Badge>
        </div>
        <Button
          className="w-full"
          variant={isSaved ? "secondary" : "default"}
          onClick={onSave}
        >
          <Heart className={isSaved ? "size-4 fill-current" : "size-4"} />
          {isSaved ? "이미 찜한 조합" : "현재 선택 찜하기"}
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {items.length === 0 ? (
          <div className="rounded-2xl bg-slate-50 p-4 text-sm text-muted-foreground">
            마음에 드는 모델과 사이즈를 찜하면 여기에 저장됩니다.
          </div>
        ) : (
          items.map((item, index) => (
            <div key={item.id} className="space-y-4">
              {index > 0 ? <Separator /> : null}
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-2">
                  <div>
                    <p className="font-medium">
                      {item.brandName} {item.modelName}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {shoeCategoryLabels[item.category]} · {item.sizeLabel}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs">
                    <Badge variant="outline">
                      불편 가능성 {item.fitScore}%
                    </Badge>
                    <Badge variant="outline">{ratingLabels[item.rating]}</Badge>
                    <Badge variant="outline">
                      길이 {formatSpace(item.spaces.length)}mm
                    </Badge>
                    <Badge variant="outline">
                      폭 {formatSpace(item.spaces.width)}mm
                    </Badge>
                  </div>
                </div>
                <Button
                  size="icon"
                  variant="ghost"
                  aria-label={`${item.modelName} 찜 삭제`}
                  onClick={() => onRemove(item.id)}
                >
                  <Trash2 className="size-4" />
                </Button>
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}

function formatSpace(value: number) {
  return value > 0 ? `+${value}` : `${value}`;
}

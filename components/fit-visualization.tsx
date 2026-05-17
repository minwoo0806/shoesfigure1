import type { FitResult, FootMeasurements, SizeOption } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type FitVisualizationProps = {
  foot: FootMeasurements;
  size: SizeOption;
  result: FitResult;
};

export function FitVisualization({ foot, size, result }: FitVisualizationProps) {
  const footLengthRatio = Math.min((foot.length / size.fitLength) * 100, 100);
  const footWidthRatio = Math.min((foot.width / size.internalWidth) * 100, 100);
  const footInstepRatio = Math.min(
    (foot.instepHeight / size.instepRoom) * 100,
    100,
  );

  return (
    <Card className="border-0 shadow-xl shadow-slate-200/80">
      <CardHeader>
        <CardTitle className="text-2xl">공간 비교 도식</CardTitle>
        <p className="text-sm text-muted-foreground">
          실제 렌더링은 2D 간이 도식이며, 계산 기준 치수의 상대 비율을 보여줍니다.
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="relative h-40 rounded-[3rem] border-2 border-slate-300 bg-slate-50 p-5">
          <div
            className="absolute left-5 top-1/2 h-20 -translate-y-1/2 rounded-[2.5rem] bg-slate-900 shadow-lg"
            style={{ width: `calc(${footLengthRatio}% - 2.5rem)` }}
          />
          <div className="absolute right-6 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
            착용 길이 차이 {result.spaces.length}mm
          </div>
        </div>

        <ComparisonBar
          label="길이"
          footValue={foot.length}
          shoeValue={size.fitLength}
          ratio={footLengthRatio}
        />
        <ComparisonBar
          label="폭"
          footValue={foot.width}
          shoeValue={size.internalWidth}
          ratio={footWidthRatio}
        />
        <ComparisonBar
          label="발등"
          footValue={foot.instepHeight}
          shoeValue={size.instepRoom}
          ratio={footInstepRatio}
        />
      </CardContent>
    </Card>
  );
}

function ComparisonBar({
  label,
  footValue,
  shoeValue,
  ratio,
}: {
  label: string;
  footValue: number;
  shoeValue: number;
  ratio: number;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium">{label}</span>
        <span className="text-muted-foreground">
          발 {footValue}mm / 기준 {shoeValue}mm
        </span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-slate-900"
          style={{ width: `${ratio}%` }}
        />
      </div>
    </div>
  );
}

import type { FitResult } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";

type FitResultCardProps = {
  result: FitResult;
};

const ratingLabels = {
  good: "좋음",
  caution: "주의",
  poor: "불편 가능성 높음",
};

const ratingVariants = {
  good: "bg-emerald-100 text-emerald-800",
  caution: "bg-amber-100 text-amber-800",
  poor: "bg-rose-100 text-rose-800",
};

const scoreRows = [
  ["toeBox", "앞코"],
  ["forefoot", "발볼"],
  ["instep", "발등"],
  ["heel", "뒤꿈치"],
] as const;

export function FitResultCard({ result }: FitResultCardProps) {
  return (
    <Card className="border-0 shadow-xl shadow-slate-200/80">
      <CardHeader className="space-y-3">
        <div className="flex items-center justify-between gap-4">
          <CardTitle className="text-2xl">착용감 분석</CardTitle>
          <Badge className={ratingVariants[result.rating]}>
            {ratingLabels[result.rating]}
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground">{result.recommendation}</p>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="grid gap-3 sm:grid-cols-3">
          <SpaceMetric label="착용 길이 차이" value={result.spaces.length} />
          <SpaceMetric label="발볼 여유" value={result.spaces.width} />
          <SpaceMetric label="발등 여유" value={result.spaces.instep} />
        </div>

        <Separator />

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="font-medium">종합 불편 가능성</p>
            <span className="text-sm text-muted-foreground">
              {result.overallScore}%
            </span>
          </div>
          <Progress value={result.overallScore} className="h-2" />
        </div>

        <div className="space-y-3">
          {scoreRows.map(([key, label]) => (
            <div key={key} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>{label}</span>
                <span className="text-muted-foreground">{result.scores[key]}%</span>
              </div>
              <Progress value={result.scores[key]} />
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-slate-50 p-4">
          <p className="mb-2 text-sm font-medium">해석</p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {result.highlights.map((highlight) => (
              <li key={highlight}>• {highlight}</li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}

function SpaceMetric({ label, value }: { label: string; value: number }) {
  const tone =
    value < 0
      ? "text-rose-700"
      : value < 3
        ? "text-amber-700"
        : "text-emerald-700";

  return (
    <div className="rounded-2xl border bg-white p-4">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className={`mt-1 text-2xl font-semibold ${tone}`}>
        {value > 0 ? "+" : ""}
        {value}mm
      </p>
    </div>
  );
}

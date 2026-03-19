const COLOR_FAMILIES = ["primary", "secondary", "accent", "muted"] as const;
const SCALES = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900] as const;
const SPECIAL_TOKENS = [
  "background",
  "foreground",
  "card",
  "card-foreground",
  "popover",
  "popover-foreground",
  "border",
  "input",
  "ring",
  "destructive",
] as const;

export function ThemePalette() {
  return (
    <section className="space-y-6">
      <h3 className="text-lg font-semibold text-foreground">색상 스케일</h3>

      {COLOR_FAMILIES.map((family) => (
        <div key={family}>
          <h4 className="mb-2 text-sm font-medium capitalize text-muted-foreground">{family}</h4>
          <div className="flex gap-1">
            {SCALES.map((scale) => (
              <div key={scale} className="flex-1">
                <div
                  className="aspect-square rounded-sm"
                  style={{ backgroundColor: `var(--${family}-${scale})` }}
                />
                <span className="mt-0.5 block text-center text-[10px] text-muted-foreground">
                  {scale}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}

      <h3 className="text-lg font-semibold text-foreground">특수 토큰</h3>
      <div className="grid grid-cols-5 gap-2">
        {SPECIAL_TOKENS.map((token) => (
          <div key={token}>
            <div
              className="h-10 rounded-sm border border-border"
              style={{ backgroundColor: `var(--${token})` }}
            />
            <span className="mt-0.5 block text-center text-[10px] text-muted-foreground">
              {token}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

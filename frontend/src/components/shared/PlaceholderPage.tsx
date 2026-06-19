interface PlaceholderPageProps {
  title: string;
  description: string;
  module: string;
}

export function PlaceholderPage({ title, description, module }: PlaceholderPageProps) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
        <p className="text-muted-foreground">{description}</p>
      </div>
      <div className="flex min-h-[300px] items-center justify-center rounded-lg border border-dashed bg-muted/30">
        <div className="text-center">
          <p className="text-lg font-medium">{module}</p>
          <p className="mt-1 text-sm text-muted-foreground">Coming in a future module</p>
        </div>
      </div>
    </div>
  );
}

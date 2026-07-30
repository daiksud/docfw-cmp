import { renderMermaidSVG } from 'beautiful-mermaid';

export function Mermaid({
  chart,
  label = 'Mermaid diagram',
}: {
  chart: string;
  label?: string;
}) {
  try {
    const svg = renderMermaidSVG(chart, {
      bg: 'var(--color-fd-card)',
      fg: 'var(--color-fd-foreground)',
      transparent: true,
    });

    return (
      <div
        className="mermaid-diagram"
        role="img"
        aria-label={label}
        dangerouslySetInnerHTML={{ __html: svg }}
      />
    );
  } catch {
    return <pre className="mermaid-fallback">{chart}</pre>;
  }
}

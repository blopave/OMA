import { cx } from "@/lib/cx";

/**
 * Plano arquitectónico — el diferenciador visual de OMA.KASAS.
 *
 * Cada propiedad de la cartera lleva su propio plano dibujado en este
 * sistema gráfico unificado: trazo de peso constante, etiquetas en mono,
 * convenciones arquitectónicas reales (arcos de barrido en aberturas,
 * doble línea en ventanas, flecha al norte, escala).
 *
 * Esta versión es un sample — un "dos ambientes" tipo de Buenos Aires —
 * para validar el lenguaje. Cuando lleguen los planos de las primeras
 * propiedades se reemplazará por una versión data-driven.
 */
export function FloorPlan({
  title = "Av. ejemplo 1234 — 4° B",
  area = "62 m²",
  caption = "Plano de muestra",
  className,
}: {
  title?: string;
  area?: string;
  caption?: string;
  className?: string;
}) {
  // Convenciones del SVG:
  //   - viewBox 0..1200 × 0..900
  //   - paredes exteriores: stroke 5
  //   - paredes interiores: stroke 3
  //   - aberturas: arco con stroke 1
  //   - ventanas: doble línea fina
  //   - texto: font-mono uppercase
  return (
    <figure className={cx("font-mono text-ink", className)}>
      <svg
        viewBox="0 0 1200 900"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={`Plano: ${title}`}
        className="w-full h-auto"
      >
        <g stroke="currentColor" fill="none" strokeLinecap="square">
          {/* ── Paredes exteriores (con cortes para puerta y ventanas) ──── */}
          {/* Top wall */}
          <line x1="60" y1="60" x2="1140" y2="60" strokeWidth="5" />

          {/* Right wall — entera con ventana en bedroom */}
          <line x1="1140" y1="60" x2="1140" y2="500" strokeWidth="5" />
          <line x1="1140" y1="720" x2="1140" y2="840" strokeWidth="5" />
          {/* Ventana derecha (doble línea) */}
          <line x1="1135" y1="500" x2="1135" y2="720" strokeWidth="1.2" />
          <line x1="1145" y1="500" x2="1145" y2="720" strokeWidth="1.2" />

          {/* Bottom wall — con ventanal en living */}
          <line x1="60" y1="840" x2="380" y2="840" strokeWidth="5" />
          <line x1="820" y1="840" x2="1140" y2="840" strokeWidth="5" />
          {/* Ventanal living (doble línea) */}
          <line x1="380" y1="835" x2="820" y2="835" strokeWidth="1.2" />
          <line x1="380" y1="845" x2="820" y2="845" strokeWidth="1.2" />

          {/* Left wall — con puerta de entrada */}
          <line x1="60" y1="60" x2="60" y2="160" strokeWidth="5" />
          <line x1="60" y1="280" x2="60" y2="840" strokeWidth="5" />
          {/* Arco de barrido de la puerta de entrada */}
          <path
            d="M 60 280 A 120 120 0 0 1 180 160"
            strokeWidth="1.2"
          />
          <line x1="60" y1="280" x2="180" y2="160" strokeWidth="1.2" />

          {/* ── Paredes interiores ────────────────────────────────────── */}
          {/* Vertical: separa living/cocina del baño y dormitorio */}
          <line x1="700" y1="60" x2="700" y2="200" strokeWidth="3" />
          <line x1="700" y1="280" x2="700" y2="580" strokeWidth="3" />
          <line x1="700" y1="680" x2="700" y2="840" strokeWidth="3" />
          {/* Puerta del baño (arco) */}
          <path
            d="M 700 280 A 80 80 0 0 1 780 200"
            strokeWidth="1"
          />
          <line x1="700" y1="280" x2="780" y2="200" strokeWidth="1" />
          {/* Puerta del dormitorio (arco) */}
          <path
            d="M 700 680 A 100 100 0 0 0 800 580"
            strokeWidth="1"
          />
          <line x1="700" y1="680" x2="800" y2="580" strokeWidth="1" />

          {/* Horizontal: separa baño de dormitorio */}
          <line x1="700" y1="380" x2="1140" y2="380" strokeWidth="3" />

          {/* Sugerencia de mesada/cocina (línea punteada — no estructural) */}
          <line
            x1="80"
            y1="300"
            x2="500"
            y2="300"
            strokeWidth="1.2"
            strokeDasharray="6 4"
          />
          <line
            x1="500"
            y1="60"
            x2="500"
            y2="300"
            strokeWidth="1.2"
            strokeDasharray="6 4"
          />

          {/* ── Etiquetas de ambientes ────────────────────────────────── */}
          <text
            x="380"
            y="600"
            textAnchor="middle"
            fontSize="22"
            letterSpacing="3"
            fontFamily="var(--font-mono)"
            fill="currentColor"
            stroke="none"
          >
            LIVING · COMEDOR
          </text>
          <text
            x="380"
            y="630"
            textAnchor="middle"
            fontSize="14"
            letterSpacing="2"
            fontFamily="var(--font-mono)"
            fill="currentColor"
            stroke="none"
            opacity="0.55"
          >
            22.4 m²
          </text>

          <text
            x="280"
            y="180"
            textAnchor="middle"
            fontSize="18"
            letterSpacing="3"
            fontFamily="var(--font-mono)"
            fill="currentColor"
            stroke="none"
          >
            COCINA
          </text>
          <text
            x="280"
            y="205"
            textAnchor="middle"
            fontSize="12"
            letterSpacing="2"
            fontFamily="var(--font-mono)"
            fill="currentColor"
            stroke="none"
            opacity="0.55"
          >
            8.6 m²
          </text>

          <text
            x="920"
            y="220"
            textAnchor="middle"
            fontSize="18"
            letterSpacing="3"
            fontFamily="var(--font-mono)"
            fill="currentColor"
            stroke="none"
          >
            BAÑO
          </text>
          <text
            x="920"
            y="245"
            textAnchor="middle"
            fontSize="12"
            letterSpacing="2"
            fontFamily="var(--font-mono)"
            fill="currentColor"
            stroke="none"
            opacity="0.55"
          >
            4.1 m²
          </text>

          <text
            x="920"
            y="600"
            textAnchor="middle"
            fontSize="22"
            letterSpacing="3"
            fontFamily="var(--font-mono)"
            fill="currentColor"
            stroke="none"
          >
            DORMITORIO
          </text>
          <text
            x="920"
            y="630"
            textAnchor="middle"
            fontSize="14"
            letterSpacing="2"
            fontFamily="var(--font-mono)"
            fill="currentColor"
            stroke="none"
            opacity="0.55"
          >
            14.2 m²
          </text>

          {/* ── Anotación de balcón / ventanal ────────────────────────── */}
          <text
            x="600"
            y="875"
            textAnchor="middle"
            fontSize="11"
            letterSpacing="2"
            fontFamily="var(--font-mono)"
            fill="currentColor"
            stroke="none"
            opacity="0.6"
          >
            VENTANAL · ORIENTACIÓN SUR
          </text>

          {/* ── Cota del frente (líneas auxiliares y medida) ──────────── */}
          <g opacity="0.55" strokeWidth="0.8">
            <line x1="60" y1="50" x2="60" y2="20" />
            <line x1="1140" y1="50" x2="1140" y2="20" />
            <line x1="60" y1="35" x2="1140" y2="35" />
            {/* tick marks at ends */}
            <line x1="55" y1="30" x2="65" y2="40" />
            <line x1="1135" y1="30" x2="1145" y2="40" />
          </g>
          <text
            x="600"
            y="28"
            textAnchor="middle"
            fontSize="11"
            letterSpacing="2"
            fontFamily="var(--font-mono)"
            fill="currentColor"
            stroke="none"
            opacity="0.7"
          >
            10.80 M
          </text>

          {/* ── Norte ───────────────────────────────────────────────── */}
          <g transform="translate(1080, 130)">
            <circle r="28" fill="none" strokeWidth="0.8" opacity="0.6" />
            <path d="M 0 -22 L 6 6 L 0 0 L -6 6 Z" fill="currentColor" stroke="none" />
            <text
              x="0"
              y="-32"
              textAnchor="middle"
              fontSize="12"
              letterSpacing="3"
              fontFamily="var(--font-mono)"
              fill="currentColor"
              stroke="none"
            >
              N
            </text>
          </g>

          {/* ── Escala ──────────────────────────────────────────────── */}
          <g transform="translate(80, 770)" opacity="0.7">
            <line x1="0" y1="0" x2="120" y2="0" strokeWidth="1" />
            <line x1="0" y1="-4" x2="0" y2="4" strokeWidth="1" />
            <line x1="60" y1="-3" x2="60" y2="3" strokeWidth="1" />
            <line x1="120" y1="-4" x2="120" y2="4" strokeWidth="1" />
            <text
              x="0"
              y="20"
              fontSize="10"
              letterSpacing="2"
              fontFamily="var(--font-mono)"
              fill="currentColor"
              stroke="none"
            >
              0
            </text>
            <text
              x="60"
              y="20"
              textAnchor="middle"
              fontSize="10"
              letterSpacing="2"
              fontFamily="var(--font-mono)"
              fill="currentColor"
              stroke="none"
            >
              1M
            </text>
            <text
              x="120"
              y="20"
              textAnchor="middle"
              fontSize="10"
              letterSpacing="2"
              fontFamily="var(--font-mono)"
              fill="currentColor"
              stroke="none"
            >
              2M
            </text>
          </g>
        </g>
      </svg>

      <figcaption className="mt-6 flex items-baseline justify-between gap-4 border-t border-ash pt-4 text-caption uppercase tracking-[0.14em] text-ink-muted">
        <span>{caption}</span>
        <span>{title}</span>
        <span>{area}</span>
      </figcaption>
    </figure>
  );
}

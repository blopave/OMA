"use client";

import { useState, type FormEvent } from "react";

const WHATSAPP = "5491141791421";

const PATHS = [
  {
    id: "vender" as const,
    label: "Quiero vender",
    blurb: "Tengo una propiedad que vender bien.",
  },
  {
    id: "comprar" as const,
    label: "Quiero comprar",
    blurb: "Estoy buscando dónde vivir.",
  },
  {
    id: "consulta" as const,
    label: "Quiero entender",
    blurb: "Tengo una situación y necesito orientarme.",
  },
];

type Path = (typeof PATHS)[number]["id"];

const PATH_QUESTIONS: Record<
  Path,
  { specific: { label: string; name: string; placeholder: string } | null; messageLabel: string }
> = {
  vender: {
    specific: {
      label: "Zona o dirección",
      name: "zona",
      placeholder: "Palermo, Belgrano R...",
    },
    messageLabel: "Contanos un poco más",
  },
  comprar: {
    specific: {
      label: "¿Qué barrio te imaginás?",
      name: "zona",
      placeholder: "Villa Crespo, Caballito...",
    },
    messageLabel: "Qué estás buscando",
  },
  consulta: {
    specific: null,
    messageLabel: "Tu situación",
  },
};

const inputClass =
  "w-full bg-transparent border-0 border-b border-bone/30 py-3 text-body text-bone placeholder:text-bone/30 focus:border-terracotta focus:outline-none transition-colors";

export function ContactForm() {
  const [path, setPath] = useState<Path | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!path) return;

    const data = new FormData(e.currentTarget);
    const nombre = String(data.get("nombre") || "").trim();
    const contacto = String(data.get("contacto") || "").trim();
    const zona = String(data.get("zona") || "").trim();
    const mensaje = String(data.get("mensaje") || "").trim();

    const message = composeMessage({ path, nombre, contacto, zona, mensaje });
    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  if (path === null) {
    return <PathSelector onSelect={setPath} />;
  }

  const question = PATH_QUESTIONS[path];
  const selected = PATHS.find((p) => p.id === path);

  return (
    <form onSubmit={handleSubmit} className="text-bone">
      <div className="mb-(--spacing-block) flex items-baseline justify-between gap-4 border-b border-bone/20 pb-3">
        <span className="font-mono text-caption uppercase tracking-[0.14em] text-bone/85">
          {selected?.label}
        </span>
        <button
          type="button"
          onClick={() => setPath(null)}
          className="font-mono text-caption uppercase tracking-[0.14em] text-bone/60 link-editorial"
        >
          ← Cambiar
        </button>
      </div>

      <div className="flex flex-col gap-8">
        <Field label="Tu nombre" name="nombre" required />
        <Field
          label="Teléfono o email"
          name="contacto"
          required
          placeholder="+54 9 ..."
        />

        {question.specific && (
          <Field
            label={question.specific.label}
            name={question.specific.name}
            placeholder={question.specific.placeholder}
          />
        )}

        <label className="block">
          <span className="font-mono text-caption uppercase tracking-[0.14em] text-bone/60">
            {question.messageLabel}
          </span>
          <textarea
            name="mensaje"
            rows={4}
            required={path === "consulta"}
            className={`${inputClass} resize-none`}
          />
        </label>

        <button
          type="submit"
          className="mt-4 self-start font-mono text-caption uppercase tracking-[0.18em] text-bone link-editorial"
        >
          Continuá por WhatsApp →
        </button>

        <p className="font-mono text-caption uppercase tracking-[0.12em] text-bone/40">
          Tu mensaje se abre en WhatsApp para que lo revises antes de enviarlo.
        </p>
      </div>
    </form>
  );
}

function PathSelector({ onSelect }: { onSelect: (p: Path) => void }) {
  return (
    <div className="text-bone">
      <p className="font-mono text-caption uppercase tracking-[0.14em] text-bone/60 mb-8">
        ¿Por dónde empezamos?
      </p>

      <ul className="border-t border-bone/15">
        {PATHS.map((p, i) => (
          <li
            key={p.id}
            className="border-b border-bone/15"
            style={{ "--n": i + 1 } as React.CSSProperties}
          >
            <button
              type="button"
              onClick={() => onSelect(p.id)}
              className="group w-full flex items-baseline justify-between gap-6 py-6 text-left"
            >
              <span className="flex flex-col gap-1">
                <span className="font-display text-display-sm leading-none text-bone">
                  {p.label}
                </span>
                <span className="font-mono text-caption uppercase tracking-[0.12em] text-bone/55">
                  {p.blurb}
                </span>
              </span>
              <span
                aria-hidden="true"
                className="font-mono text-caption uppercase tracking-[0.18em] text-bone/55 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-terracotta"
              >
                §0{i + 1} →
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Field({
  label,
  name,
  placeholder,
  required = false,
}: {
  label: string;
  name: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="font-mono text-caption uppercase tracking-[0.14em] text-bone/60">
        {label}
      </span>
      <input
        type="text"
        name={name}
        required={required}
        placeholder={placeholder}
        className={inputClass}
      />
    </label>
  );
}

function composeMessage({
  path,
  nombre,
  contacto,
  zona,
  mensaje,
}: {
  path: Path;
  nombre: string;
  contacto: string;
  zona: string;
  mensaje: string;
}): string {
  const opener = `Hola OMA.KASAS, soy ${nombre}.`;

  const middle = (() => {
    switch (path) {
      case "vender":
        return zona
          ? `Quiero vender. La propiedad está en ${zona}.`
          : "Quiero vender una propiedad.";
      case "comprar":
        return zona
          ? `Estoy buscando una casa en ${zona}.`
          : "Estoy buscando una casa.";
      case "consulta":
        return "Tengo una consulta:";
    }
  })();

  const lines = [opener, "", middle];
  if (mensaje) {
    lines.push("", mensaje);
  }
  lines.push("", `Me podés escribir a ${contacto}.`);

  return lines.join("\n");
}

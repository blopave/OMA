import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/primitives/Container";
import { Heading } from "@/components/Heading";

export const metadata: Metadata = {
  title: "No encontrada — OMA.KASAS",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="contenido" className="flex-1">
        <section className="pt-(--spacing-section) pb-(--spacing-section)">
          <Container>
            <header>
              <div className="flex items-baseline justify-between border-t border-ash pt-4">
                <span className="font-mono text-caption uppercase tracking-[0.14em] text-ink-muted">
                  § 404
                </span>
                <span className="font-mono text-caption uppercase tracking-[0.14em] text-ink-muted">
                  No encontrada
                </span>
              </div>

              <div className="mt-(--spacing-block) grid grid-cols-12 gap-x-6">
                <div className="col-span-12 lg:col-span-10 lg:col-start-2">
                  <Heading as="h1" size="display-xl" className="max-w-[16ch]">
                    Esta página{" "}
                    <span className="italic text-terracotta/90">no está.</span>
                  </Heading>

                  <p className="mt-(--spacing-block) text-body-lg text-ink/75 max-w-prose">
                    Tal vez la propiedad ya se vendió, o la URL traía un punto
                    de más, o algo cambió de sitio. La cartera sigue ahí —
                    nosotros también.
                  </p>

                  <div className="mt-(--spacing-block) flex flex-wrap items-center gap-x-10 gap-y-4">
                    <Link href="/propiedades" className="link-editorial text-body">
                      Ver la cartera →
                    </Link>
                    <Link href="/" className="link-editorial text-body">
                      Volver al inicio →
                    </Link>
                    <Link href="/#contacto" className="link-editorial text-body">
                      Hablemos →
                    </Link>
                  </div>
                </div>
              </div>
            </header>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}

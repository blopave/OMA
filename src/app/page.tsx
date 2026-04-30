import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/sections/Hero";
import { Nosotros } from "@/components/sections/Nosotros";
import { Servicio } from "@/components/sections/Servicio";
import { Vendemos } from "@/components/sections/Vendemos";
import { Comprar } from "@/components/sections/Comprar";
import { Red } from "@/components/sections/Red";
import { Contacto } from "@/components/sections/Contacto";

export default function Home() {
  return (
    <>
      <Header />
      <main id="contenido" className="flex-1">
        <Hero />
        <Nosotros />
        <Servicio />
        <Vendemos />
        <Comprar />
        <Red />
        <Contacto />
      </main>
      <Footer />
    </>
  );
}

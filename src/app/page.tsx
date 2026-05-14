import Encabezado from "@/componentes/Encabezado";
import Hero from "@/componentes/Hero";
import Problema from "@/componentes/Problema";
import Solucion from "@/componentes/Solucion";
import Niveles from "@/componentes/Niveles";
import ComoFunciona from "@/componentes/ComoFunciona";
import Programa from "@/componentes/Programa";
import PorQueElegirnos from "@/componentes/PorQueElegirnos";
import SobreFabia from "@/componentes/SobreFabia";
import Planes from "@/componentes/Planes";
import PreguntasFrecuentes from "@/componentes/PreguntasFrecuentes";
import CTAFinal from "@/componentes/CTAFinal";
import PieDePagina from "@/componentes/PieDePagina";
import BotonWhatsAppFlotante from "@/componentes/BotonWhatsAppFlotante";
import BotonCTAMovil from "@/componentes/BotonCTAMovil";

export default function HomePage() {
  return (
    <>
      <Encabezado />
      <main>
        <Hero />
        <Problema />
        <Solucion />
        <Niveles />
        <ComoFunciona />
        <Programa />
        <PorQueElegirnos />
        <SobreFabia />
        <Planes />
        <PreguntasFrecuentes />
        <CTAFinal />
      </main>
      <PieDePagina />
      <BotonWhatsAppFlotante />
      <BotonCTAMovil />
    </>
  );
}

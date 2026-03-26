import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";

export const metadata: Metadata = {
  title: "Lilith Estética Personalizada — Remodelação Corporal e Estética Avançada | São Paulo",
  description:
    "Clínica especialista em remodelação corporal e estética avançada em São Paulo. Criolipólise, harmonização de glúteos, botox e procedimentos faciais.",
};

const WA = "https://wa.me/5511999999999";
const MAPS = "https://www.google.com/maps/search/Rua+das+Perobas+225+S%C3%A3o+Paulo+SP";
const WA_CRIO = `${WA}?text=${encodeURIComponent("Olá! Quero agendar criolipólise na Lilith.")}`;
const WA_AVALIACAO = `${WA}?text=${encodeURIComponent("Olá! Gostaria de agendar uma avaliação na Lilith Estética.")}`;
const WA_REMODELAR = `${WA}?text=${encodeURIComponent("Olá! Quero agendar remodelação corporal — protocolos completos da Lilith.")}`;
const WA_CORPORAL = `${WA}?text=${encodeURIComponent("Olá! Quero saber mais sobre os tratamentos corporais da Lilith.")}`;
const WA_FACIAL = `${WA}?text=${encodeURIComponent("Olá! Quero saber mais sobre os procedimentos faciais da Lilith.")}`;
const WA_CLINICA = `${WA}?text=${encodeURIComponent("Olá! Quero conhecer a Lilith Estética.")}`;

const procedimentos = [
  {
    title: "Criolipólise",
    desc: "Redução de gordura localizada com tecnologia de congelamento de gordura.",
    href: "/criolipolise-297",
    waText: "Olá! Quero saber mais sobre criolipólise na Lilith.",
  },
  {
    title: "Botox",
    desc: "Suavização de linhas de expressão e rejuvenescimento facial.",
    waText: "Olá! Quero saber mais sobre botox na Lilith.",
  },
  {
    title: "Harmonização de Glúteos",
    desc: "Protocolo para melhorar contorno, projeção e firmeza do glúteo.",
    waText: "Olá! Quero saber mais sobre harmonização de glúteos na Lilith.",
  },
  {
    title: "Bioestimulador de Colágeno",
    desc: "Estimulação natural da produção de colágeno para firmeza da pele.",
    waText: "Olá! Quero saber mais sobre bioestimulador de colágeno na Lilith.",
  },
];

const protocolos = [
  {
    title: "Crio Turbo",
    items: ["10 criolipólises", "5 enzimas", "2 lipo sem corte", "consulta nutricional", "auriculoterapia"],
  },
  {
    title: "Crio 360°",
    items: ["criolipólise abdômen + costas", "enzimas", "lipo sem corte", "detox corporal"],
  },
  {
    title: "Crioexposição",
    desc: "Protocolo avançado de congelamento de gordura com acompanhamento nutricional.",
    items: [],
  },
];

const depoimentos = [
  "Meu abdômen reduziu bastante depois do protocolo de criolipólise.",
  "O atendimento é excelente e os resultados realmente aparecem.",
  "Melhor investimento que fiz no meu corpo.",
];

export default function HomePage() {
  return (
    <div className="site-wrap" style={{ paddingBottom: "5rem" }}>
      <Header
        showNav
        waText="Olá! Gostaria de agendar uma avaliação na Lilith Estética."
        waLabel="AGENDE SUA AVALIAÇÃO"
      />

      <main>
        {/* Hero */}
        <section className="hero-home" aria-label="Apresentação">
          <h1 className="font-display">
            Clínica Especialista em Remodelação Corporal e Estética Avançada
          </h1>
          <p>
            Protocolos personalizados para redução de gordura, harmonização corporal e rejuvenescimento
            facial em São Paulo.
          </p>
          <span className="highlight">
            Criolipólise avançada · Harmonização de glúteos · Botox e faciais · Protocolos completos
          </span>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", justifyContent: "center", marginTop: "0.5rem" }}>
            <a href={WA_AVALIACAO} className="btn btn-primario" target="_blank" rel="noopener noreferrer">
              AGENDAR AVALIAÇÃO
            </a>
            <a href={WA} className="btn btn-whatsapp" target="_blank" rel="noopener noreferrer">
              FALAR NO WHATSAPP
            </a>
          </div>
        </section>

        {/* Procedimentos */}
        <section className="section section-alt" id="procedimentos" aria-label="Procedimentos mais procurados">
          <div className="container">
            <h2 className="section-title font-display">Procedimentos Mais Procurados</h2>
            <div className="cards-grid">
              {procedimentos.map((proc) => (
                <div key={proc.title} className="card">
                  <h3 className="font-display">{proc.title}</h3>
                  <p>{proc.desc}</p>
                  {proc.href ? (
                    <a href={proc.href} className="btn btn-escuro" style={{ alignSelf: "flex-start" }}>
                      SAIBA MAIS
                    </a>
                  ) : (
                    <a
                      href={`${WA}?text=${encodeURIComponent(proc.waText)}`}
                      className="btn btn-escuro"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ alignSelf: "flex-start" }}
                    >
                      SAIBA MAIS
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Protocolos */}
        <section className="section section-white" id="protocolos" aria-label="Protocolos completos">
          <div className="container">
            <h2 className="section-title font-display">Protocolos Completos de Remodelação Corporal</h2>
            <p className="section-intro">
              Na Lilith Estética desenvolvemos protocolos completos que combinam diferentes tecnologias para
              potencializar os resultados e promover uma remodelação corporal mais eficiente.
            </p>
            <div className="protocolos-grid">
              {protocolos.map((p) => (
                <div key={p.title} className="protocolo-card">
                  <h3 className="font-display">{p.title}</h3>
                  {p.items.length > 0 && (
                    <ul>
                      {p.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                  {p.desc && <p>{p.desc}</p>}
                </div>
              ))}
            </div>
            <div style={{ textAlign: "center", marginTop: "1rem" }}>
              <a href={WA_REMODELAR} className="btn btn-whatsapp" target="_blank" rel="noopener noreferrer">
                AGENDAR REMODELAÇÃO
              </a>
            </div>
          </div>
        </section>

        {/* Corporais */}
        <section className="section section-alt" id="corporal" aria-label="Tratamentos corporais">
          <div className="container">
            <h2 className="section-title font-display">Tratamentos Corporais</h2>
            <ul className="lista">
              <li>Criolipólise</li>
              <li>Redução de gordura localizada</li>
              <li>Tratamento de celulite</li>
              <li>Tratamento de flacidez</li>
              <li>Remodelação corporal</li>
              <li>Protocolos para papada</li>
            </ul>
            <p style={{ color: "var(--cor-texto-claro)", marginBottom: "1rem" }}>
              Tratamentos desenvolvidos para melhorar contorno corporal, reduzir gordura localizada e
              promover uma silhueta mais harmoniosa.
            </p>
            <a href={WA_CORPORAL} className="btn btn-escuro" target="_blank" rel="noopener noreferrer">
              VER TRATAMENTOS CORPORAIS
            </a>
          </div>
        </section>

        {/* Faciais */}
        <section className="section section-white" id="facial" aria-label="Procedimentos faciais">
          <div className="container">
            <h2 className="section-title font-display">Procedimentos Faciais</h2>
            <ul className="lista">
              <li>Botox</li>
              <li>Preenchimento labial</li>
              <li>Bioestimulador de colágeno</li>
              <li>Harmonização facial</li>
            </ul>
            <p style={{ color: "var(--cor-texto-claro)", marginBottom: "1rem" }}>
              Procedimentos estéticos faciais que valorizam a beleza natural e ajudam a suavizar sinais do
              envelhecimento.
            </p>
            <a href={WA_FACIAL} className="btn btn-escuro" target="_blank" rel="noopener noreferrer">
              VER PROCEDIMENTOS FACIAIS
            </a>
          </div>
        </section>

        {/* Sobre */}
        <section className="section section-alt" id="sobre" aria-label="Sobre a clínica">
          <div className="container">
            <div style={{ maxWidth: "720px", margin: "0 auto", textAlign: "center" }}>
              <h2 className="section-title font-display">Especialistas em Remodelação Corporal</h2>
              <p style={{ color: "var(--cor-texto-claro)", marginBottom: "1rem" }}>
                A Lilith Estética Personalizada é uma clínica especializada em protocolos de remodelação
                corporal e estética avançada.
              </p>
              <p style={{ color: "var(--cor-texto-claro)", marginBottom: "1rem" }}>
                Com equipamentos modernos e profissionais especializados, nosso objetivo é oferecer
                tratamentos seguros e eficazes para quem deseja melhorar o contorno corporal, reduzir
                gordura localizada e valorizar a beleza natural.
              </p>
              <ul className="diferenciais">
                <li>mais de 5 anos de atuação</li>
                <li>mais de 5.000 pacientes atendidas</li>
                <li>protocolos personalizados</li>
                <li>equipamentos profissionais</li>
              </ul>
              <p style={{ color: "var(--cor-texto-claro)", marginBottom: "1.5rem" }}>
                Localização estratégica em São Paulo, próxima ao metrô Jabaquara.
              </p>
              <a href={WA_CLINICA} className="btn btn-escuro" target="_blank" rel="noopener noreferrer">
                CONHECER A CLÍNICA
              </a>
            </div>
          </div>
        </section>

        {/* Depoimentos */}
        <section className="section section-white" id="depoimentos" aria-label="Depoimentos">
          <div className="container">
            <h2 className="section-title font-display">Veja Experiências de Quem Já Fez</h2>
            <div className="depoimentos-grid">
              {depoimentos.map((texto, i) => (
                <blockquote key={i} className="depoimento">
                  <p>{`"${texto}"`}</p>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* CTA agendar */}
        <section className="cta-section" id="agendar" aria-label="Agendar avaliação">
          <h2 className="font-display">Agende Sua Avaliação</h2>
          <p>
            Se você deseja melhorar o contorno corporal ou realizar procedimentos estéticos com segurança,
            agende uma avaliação com nossa equipe.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", justifyContent: "center" }}>
            <a href={WA_AVALIACAO} className="btn btn-primario" target="_blank" rel="noopener noreferrer">
              AGENDAR AVALIAÇÃO
            </a>
            <a href={WA} className="btn btn-whatsapp" target="_blank" rel="noopener noreferrer">
              FALAR NO WHATSAPP
            </a>
          </div>
        </section>

        {/* Localização */}
        <section className="section section-alt" id="localizacao" aria-label="Localização">
          <div className="container">
            <div style={{ maxWidth: "600px", margin: "0 auto", textAlign: "center" }}>
              <h2 className="section-title font-display">Onde Estamos</h2>
              <p style={{ fontSize: "1.1rem", fontWeight: 500, color: "var(--cor-primaria)", margin: "0.5rem 0 1rem" }}>
                Rua das Perobas, 225 — São Paulo – SP
              </p>
              <p style={{ color: "var(--cor-texto-claro)", marginBottom: "0.75rem" }}>
                Próxima ao Metrô Jabaquara
              </p>
              <div className="map-wrap">
                <iframe
                  src="https://www.google.com/maps?q=Rua+das+Perobas+225+S%C3%A3o+Paulo+SP&output=embed"
                  title="Localização Lilith Estética"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <a
                href={MAPS}
                className="btn btn-escuro"
                target="_blank"
                rel="noopener noreferrer"
                style={{ marginTop: "1rem" }}
              >
                COMO CHEGAR
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <MobileBar />
    </div>
  );
}

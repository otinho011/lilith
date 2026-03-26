import type { Metadata } from "next";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Preenchimento Labial — Lilith Estética",
  description:
    "Preenchimento labial com ácido hialurônico para lábios mais volumosos, hidratados e harmoniosos. Procedimento seguro na Lilith Estética, São Paulo.",
};

const WA_LABIAL = `https://wa.me/5511999999999?text=${encodeURIComponent(
  "Quero agendar preenchimento labial na Lilith"
)}`;

const etapas = [
  {
    titulo: "Avaliação personalizada",
    desc: "A especialista analisa o formato e as proporções dos seus lábios para o resultado mais natural.",
  },
  {
    titulo: "Anestesia tópica",
    desc: "Creme anestésico aplicado antes do procedimento para máximo conforto.",
  },
  {
    titulo: "Preenchimento com ácido hialurônico",
    desc: "Produto premium injetado com técnica precisa para volume e hidratação naturais.",
  },
  {
    titulo: "Resultado imediato",
    desc: "Lábios mais volumosos e harmoniosos logo após o procedimento, com duração de 6 a 12 meses.",
  },
];

const depoimentos = [
  "Ficou muito natural, exatamente o que eu queria. Super recomendo!",
  "A profissional é muito habilidosa. Me deixou confortável durante todo o procedimento.",
  "Meus lábios ficaram lindos e com aspecto muito natural. Voltarei com certeza!",
];

export default function PreenchimentoLabialPage() {
  return (
    <div className="site-wrap">
      <Header
        waText="Quero agendar preenchimento labial na Lilith"
        waLabel="WhatsApp"
        homeHref="/"
      />

      <main>
        {/* Hero */}
        <section className="hero-lp" aria-label="Preenchimento Labial">
          <span className="badge">Procedimento Facial</span>
          <h1 className="font-display">Preenchimento Labial</h1>
          <h2>
            Lábios mais volumosos, hidratados e harmoniosos com ácido hialurônico — resultado natural e
            imediato em São Paulo.
          </h2>
          <ul className="bullets">
            <li>Ácido hialurônico premium</li>
            <li>Resultado natural e proporcional</li>
            <li>Procedimento seguro com anestesia</li>
            <li>Duração de 6 a 12 meses</li>
          </ul>
          <a
            href={WA_LABIAL}
            className="btn btn-primario btn-block"
            style={{ margin: "0 auto" }}
            target="_blank"
            rel="noopener noreferrer"
          >
            QUERO AGENDAR MEU PREENCHIMENTO!
          </a>
          <p className="selo">★ Mais de 5.000 procedimentos realizados na Lilith</p>
        </section>

        {/* Para quem é */}
        <section style={{ background: "var(--cor-fundo-claro)", padding: 0 }}>
          <div className="lp-sec lp-sec-wide">
            <div className="lp-in">
              <h2 className="font-display">Para quem é esse procedimento</h2>
              <p>
                Para quem deseja lábios mais volumosos e hidratados de forma natural e segura. Indicado
                também para quem quer repor volume perdido com o envelhecimento ou melhorar a proporção
                labial.
              </p>
            </div>
          </div>
        </section>

        {/* Como funciona */}
        <section className="lp-sec" aria-label="Como funciona">
          <h2 className="font-display">Como funciona</h2>
          <ul className="pacote-lista">
            {etapas.map((etapa) => (
              <li key={etapa.titulo}>
                <strong>{etapa.titulo}</strong>
                <span>{etapa.desc}</span>
              </li>
            ))}
          </ul>

          <div className="surface-dark" style={{ marginTop: "1.5rem" }}>
            <p className="font-display" style={{ fontSize: "1.1rem", marginBottom: "0.6rem", color: "#fff" }}>
              O que você pode esperar
            </p>
            <ul className="benef-lista">
              <li>Lábios mais cheios e definidos imediatamente</li>
              <li>Aspecto natural, sem exageros</li>
              <li>Hidratação profunda e durável</li>
            </ul>
          </div>
        </section>

        {/* Sobre a Lilith */}
        <section style={{ background: "var(--cor-fundo-claro)", padding: 0 }}>
          <div className="lp-sec lp-sec-wide">
            <div className="lp-in">
              <h2 className="font-display">Especialistas em harmonização facial</h2>
              <p>
                A Lilith Estética conta com profissionais especializados e materiais premium. Mais de 5
                anos de experiência e localização privilegiada em São Paulo, perto do Metrô Jabaquara.
              </p>
            </div>
          </div>
        </section>

        {/* Depoimentos */}
        <section className="lp-sec" aria-label="Depoimentos">
          <h2 className="font-display">O que nossas clientes dizem</h2>
          <div className="depo-grid">
            {depoimentos.map((texto, i) => (
              <blockquote key={i} className="depo-card">
                <p>{`"${texto}"`}</p>
              </blockquote>
            ))}
          </div>
        </section>

        {/* CTA final */}
        <section className="cta-fin" aria-label="Ação final">
          <h2 className="font-display">Agende seu procedimento</h2>
          <p>
            Vagas limitadas. Entre em contato agora pelo WhatsApp e garanta seu horário com nossa
            especialista.
          </p>
          <a
            href={WA_LABIAL}
            className="btn btn-primario btn-block"
            style={{ margin: "0 auto" }}
            target="_blank"
            rel="noopener noreferrer"
          >
            QUERO MEUS LÁBIOS PERFEITOS!
          </a>
        </section>
      </main>

      <footer className="lp-foot">
        <a href="/">Site principal</a>
        <a href="/bumbum-de-verao">Ver Bumbum de Verão</a>
      </footer>
    </div>
  );
}

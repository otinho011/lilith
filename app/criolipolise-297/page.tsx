import type { Metadata } from "next";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Criolipólise Essencial R$ 297 — Lilith Estética",
  description:
    "06 criolipólises + lipo sem corte + detox + massagem modeladora. Gordura localizada sem cirurgia, em São Paulo. Pacote essencial da Lilith Estética.",
};

const WA_AGENDAR = `https://wa.me/5511999999999?text=${encodeURIComponent(
  "Quero agendar Criolipólise Essencial R$297"
)}`;
const WA_PACOTE = `https://wa.me/5511999999999?text=${encodeURIComponent(
  "Quero pacote Criolipólise R$297"
)}`;

const itens = [
  {
    titulo: "06 Criolipólises",
    desc: "Congelamento que atua na gordura localizada de forma não invasiva.",
  },
  {
    titulo: "01 Lipo sem corte",
    desc: "Auxilia na modelagem do contorno e potencializa o resultado.",
  },
  {
    titulo: "01 Detox corporal",
    desc: "Apoia a eliminação de toxinas e redução de inchaço.",
  },
  {
    titulo: "01 Massagem modeladora",
    desc: "Circulação, drenagem e silhueta mais refinada.",
  },
];

const depoimentos = [
  "Notei diferença nas medidas logo nas primeiras sessões.",
  "Preço justo e tratamento sério. Superou minhas expectativas.",
  "Melhor decisão para o meu corpo este ano.",
];

export default function CriolipolisePage() {
  return (
    <div className="site-wrap">
      <Header
        waText="Quero Criolipólise Essencial R$297"
        waLabel="WhatsApp"
        homeHref="/"
      />

      <main>
        {/* Hero */}
        <section className="hero-lp" aria-label="Oferta Criolipólise Essencial">
          <div className="pill-price">R$ 297</div>
          <h1 className="font-display">Criolipólise Essencial</h1>
          <h2>
            06 criolipólises + lipo sem corte + detox + massagem modeladora — gordura localizada sem
            cirurgia, em São Paulo.
          </h2>
          <a href={WA_AGENDAR} className="btn btn-primario btn-block" style={{ margin: "0 auto" }} target="_blank" rel="noopener noreferrer">
            QUERO AGENDAR MINHA SESSÃO AGORA!
          </a>
          <p className="selo">★ Mais de 5.000 protocolos de sucesso na Lilith</p>
        </section>

        {/* Por que esse pacote */}
        <section style={{ background: "var(--cor-fundo-claro)", padding: 0 }}>
          <div className="lp-sec lp-sec-wide">
            <div className="lp-in">
              <h2 className="font-display">Por que esse pacote?</h2>
              <p>
                É a porta de entrada ideal: corpo mais definido, investimento acessível e protocolo
                completo para quem quer começar com segurança.
              </p>
            </div>
          </div>
        </section>

        {/* O que está incluso */}
        <section className="lp-sec" aria-label="O que está incluso">
          <h2 className="font-display">O que está incluso</h2>
          <ul className="pacote-lista">
            {itens.map((item) => (
              <li key={item.titulo}>
                <strong>{item.titulo}</strong>
                <span>{item.desc}</span>
              </li>
            ))}
          </ul>

          <div className="surface-dark" style={{ marginTop: "1.5rem" }}>
            <p className="font-display" style={{ fontSize: "1.1rem", marginBottom: "0.6rem", color: "#fff" }}>
              Resultados que você pode sentir
            </p>
            <ul className="benef-lista">
              <li>Redução de medidas e corpo mais esculpido</li>
              <li>Pele com aspecto mais liso</li>
              <li>Mais autoestima, sem dor e sem recuperação</li>
            </ul>
          </div>
        </section>

        {/* Sobre a Lilith */}
        <section style={{ background: "var(--cor-fundo-claro)", padding: 0 }}>
          <div className="lp-sec lp-sec-wide">
            <div className="lp-in">
              <h2 className="font-display">Lilith Estética</h2>
              <p>
                Mais de 5 anos e milhares de clientes satisfeitas. Equipe especializada e equipamentos
                modernos — perto do Metrô Jabaquara.
              </p>
            </div>
          </div>
        </section>

        {/* Depoimentos */}
        <section className="lp-sec" aria-label="Depoimentos">
          <h2 className="font-display">Quem já fez, recomenda</h2>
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
          <h2 className="font-display">Vagas limitadas</h2>
          <p>Oferta por tempo limitado. Fale com a equipe para reservar seu pacote Essencial.</p>
          <a
            href={WA_PACOTE}
            className="btn btn-primario btn-block"
            style={{ margin: "0 auto" }}
            target="_blank"
            rel="noopener noreferrer"
          >
            QUERO MEU CORPO NOVO POR R$ 297!
          </a>
        </section>
      </main>

      <footer className="lp-foot">
        <a href="/">Site principal</a>
        <a href="/criolipolise-697">Ver pacote completo R$ 697</a>
      </footer>
    </div>
  );
}

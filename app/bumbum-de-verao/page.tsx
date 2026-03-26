import type { Metadata } from "next";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Bumbum de Verão — Lilith Estética",
  description:
    "Protocolo completo para modelar, firmar e dar volume ao glúteo. Harmonização de glúteos com tecnologia avançada na Lilith Estética, São Paulo.",
};

const WA_BUMBUM = `https://wa.me/5511999999999?text=${encodeURIComponent(
  "Quero o protocolo Bumbum de Verão da Lilith"
)}`;

const itens = [
  {
    titulo: "Harmonização de Glúteos",
    desc: "Protocolo para melhorar contorno, projeção e firmeza do glúteo de forma não invasiva.",
  },
  {
    titulo: "Radiofrequência",
    desc: "Estimula o colágeno e melhora a firmeza e textura da pele na região glútea.",
  },
  {
    titulo: "Enzima lipolítica",
    desc: "Reduz depósitos de gordura localizada e melhora a definição do contorno.",
  },
  {
    titulo: "Massagem modeladora",
    desc: "Drenagem, circulação e silhueta mais refinada para potencializar os resultados.",
  },
];

const depoimentos = [
  "Meu bumbum ficou muito mais firme e levantado depois do protocolo.",
  "Resultado incrível sem cirurgia. Me sinto muito mais confiante.",
  "Atendimento excelente e resultado visível já nas primeiras sessões.",
];

export default function BumbumVeraoPage() {
  return (
    <div className="site-wrap">
      <Header
        waText="Quero o protocolo Bumbum de Verão da Lilith"
        waLabel="WhatsApp"
        homeHref="/"
      />

      <main>
        {/* Hero */}
        <section className="hero-lp" aria-label="Bumbum de Verão">
          <span className="badge">Protocolo Exclusivo</span>
          <h1 className="font-display">Bumbum de Verão</h1>
          <h2>
            Protocolo completo para modelar, firmar e dar volume ao glúteo — sem cirurgia, com resultados
            reais em São Paulo.
          </h2>
          <ul className="bullets">
            <li>Harmonização de glúteos não invasiva</li>
            <li>Firmeza e definição do contorno</li>
            <li>Sem dor e sem recuperação</li>
            <li>Protocolo personalizado para seu corpo</li>
          </ul>
          <a
            href={WA_BUMBUM}
            className="btn btn-primario btn-block"
            style={{ margin: "0 auto" }}
            target="_blank"
            rel="noopener noreferrer"
          >
            QUERO MEU BUMBUM DE VERÃO!
          </a>
          <p className="selo">★ Mais de 5.000 protocolos de sucesso na Lilith</p>
        </section>

        {/* Para quem é */}
        <section style={{ background: "var(--cor-fundo-claro)", padding: 0 }}>
          <div className="lp-sec lp-sec-wide">
            <div className="lp-in">
              <h2 className="font-display">Para quem é esse protocolo</h2>
              <p>
                Para quem quer um glúteo mais firme, arredondado e definido sem recorrer a procedimentos
                cirúrgicos. Ideal para quem busca resultado seguro e eficaz.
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
              Resultados que você vai sentir
            </p>
            <ul className="benef-lista">
              <li>Glúteo mais firme e levantado</li>
              <li>Contorno mais definido e harmonioso</li>
              <li>Mais autoestima e segurança no verão</li>
            </ul>
          </div>
        </section>

        {/* Sobre a Lilith */}
        <section style={{ background: "var(--cor-fundo-claro)", padding: 0 }}>
          <div className="lp-sec lp-sec-wide">
            <div className="lp-in">
              <h2 className="font-display">Por que escolher a Lilith?</h2>
              <p>
                Mais de 5 anos de experiência e milhares de clientes satisfeitas. Equipe especializada,
                equipamentos modernos e localização privilegiada em São Paulo, perto do Metrô Jabaquara.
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
          <p>
            Garanta seu protocolo Bumbum de Verão antes que as vagas acabem. Fale agora pelo WhatsApp.
          </p>
          <a
            href={WA_BUMBUM}
            className="btn btn-primario btn-block"
            style={{ margin: "0 auto" }}
            target="_blank"
            rel="noopener noreferrer"
          >
            QUERO AGENDAR MEU PROTOCOLO!
          </a>
        </section>
      </main>

      <footer className="lp-foot">
        <a href="/">Site principal</a>
        <a href="/criolipolise-297">Ver pacote Criolipólise R$ 297</a>
      </footer>
    </div>
  );
}

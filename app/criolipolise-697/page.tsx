import type { Metadata } from "next";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Protocolo Transformação R$ 697 — Lilith Estética",
  description:
    "10 criolipólises + enzima lipolítica + lipo sem corte + detox + cinta modeladora. O pacote mais completo para quem quer resultado de verdade.",
};

const WA_TRANSFORMACAO = `https://wa.me/5511999999999?text=${encodeURIComponent(
  "Quero Protocolo Transformação R$697"
)}`;
const WA_COMPLETA = `https://wa.me/5511999999999?text=${encodeURIComponent(
  "Quero transformação completa R$697"
)}`;

const itens = [
  {
    titulo: "10 Criolipólises",
    desc: "Atuação em múltiplas áreas para resultado mais homogêneo.",
  },
  {
    titulo: "01 Enzima lipolítica",
    desc: "Potencializa a quebra de gordura e acelera resultados locais.",
  },
  {
    titulo: "01 Lipo sem corte",
    desc: "Refina contorno e textura da pele em conjunto com a crio.",
  },
  {
    titulo: "01 Detox corporal",
    desc: "Apoio à circulação e à eliminação de toxinas.",
  },
  {
    titulo: "01 Cinta modeladora",
    desc: "Ajuda a manter e potencializar a nova silhueta.",
  },
];

const depoimentos = [
  "Investimento que valeu cada centavo.",
  "Protocolo completo fez diferença enorme.",
  "Equipe séria e resultado acima do esperado.",
];

export default function Crio697Page() {
  return (
    <div className="site-wrap">
      <Header
        waText="Quero Protocolo Transformação R$697"
        waLabel="WhatsApp"
        homeHref="/"
      />

      <main>
        {/* Hero */}
        <section className="hero-lp" aria-label="Oferta Protocolo Transformação">
          <span className="badge">Protocolo Transformação</span>
          <div className="pill-price">R$ 697</div>
          <h1 className="font-display">Remodelação completa</h1>
          <h2>
            10 criolipólises + enzima lipolítica + lipo sem corte + detox + cinta modeladora — o pacote
            mais completo para quem quer resultado de verdade.
          </h2>
          <a
            href={WA_TRANSFORMACAO}
            className="btn btn-primario btn-block"
            style={{ margin: "0 auto" }}
            target="_blank"
            rel="noopener noreferrer"
          >
            GARANTA MINHA TRANSFORMAÇÃO AGORA!
          </a>
          <p className="selo">★ +5.000 clientes atendidas na Lilith</p>
        </section>

        {/* Para quem é */}
        <section style={{ background: "var(--cor-fundo-claro)", padding: 0 }}>
          <div className="lp-sec lp-sec-wide">
            <div className="lp-in">
              <h2 className="font-display">Para quem é esse protocolo</h2>
              <p>
                Para quem busca resultado intenso e duradouro: combinação de tecnologias para eliminar
                gordura, tonificar e modelar o corpo.
              </p>
            </div>
          </div>
        </section>

        {/* Tudo que você recebe */}
        <section className="lp-sec" aria-label="O que está incluso">
          <h2 className="font-display">Tudo que você recebe</h2>
          <ul className="pacote-lista">
            {itens.map((item) => (
              <li key={item.titulo}>
                <strong>{item.titulo}</strong>
                <span>{item.desc}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Benefícios */}
        <section style={{ background: "var(--cor-fundo-claro)", padding: 0 }}>
          <div className="lp-sec lp-sec-wide">
            <div className="lp-in" style={{ display: "flex", justifyContent: "center" }}>
              <div className="surface-dark" style={{ width: "100%" }}>
                <p className="font-display" style={{ fontSize: "1.1rem", color: "#fff", marginBottom: "0.5rem" }}>
                  Benefícios em foco
                </p>
                <ul className="benef-lista">
                  <li>Redução de medidas e corpo mais tonificado</li>
                  <li>Pele com aspecto mais firme</li>
                  <li>Protocolo pensado para resultados duradouros</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Confiança */}
        <section className="lp-sec" aria-label="Credenciais Lilith">
          <h2 className="font-display">Confiança Lilith</h2>
          <p style={{ textAlign: "center", color: "var(--cor-texto-claro)" }}>
            Equipe especializada, equipamentos de ponta e localização privilegiada em São Paulo, perto do
            Metrô Jabaquara.
          </p>
        </section>

        {/* Depoimentos */}
        <section style={{ background: "var(--cor-fundo-claro)", padding: 0 }}>
          <div className="lp-sec lp-sec-wide">
            <div className="lp-in">
              <h2 className="font-display">Histórias reais</h2>
              <div className="depo-grid">
                {depoimentos.map((texto, i) => (
                  <blockquote key={i} className="depo-card">
                    <p>{`"${texto}"`}</p>
                  </blockquote>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA final */}
        <section className="cta-fin" aria-label="Ação final">
          <h2 className="font-display">Últimas vagas com valor promocional</h2>
          <p>Garanta seu protocolo completo. Fale agora pelo WhatsApp.</p>
          <a
            href={WA_COMPLETA}
            className="btn btn-primario btn-block"
            style={{ margin: "0 auto" }}
            target="_blank"
            rel="noopener noreferrer"
          >
            QUERO MINHA TRANSFORMAÇÃO COMPLETA!
          </a>
        </section>
      </main>

      <footer className="lp-foot">
        <a href="/">Site principal</a>
        <a href="/criolipolise-297">Ver pacote Essencial R$ 297</a>
      </footer>
    </div>
  );
}

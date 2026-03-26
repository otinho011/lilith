const WA = "https://wa.me/5511999999999";

export default function MobileBar() {
  return (
    <nav className="mobile-bar" aria-label="Navegação rápida mobile">
      <a href="/">Início</a>
      <a href="/#procedimentos">Procedimentos</a>
      <a href={WA} target="_blank" rel="noopener noreferrer">WhatsApp</a>
    </nav>
  );
}

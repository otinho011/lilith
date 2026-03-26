import Image from "next/image";
import Link from "next/link";

const WA_BASE = "https://wa.me/5511999999999";

interface HeaderProps {
  waText?: string;
  waLabel?: string;
  homeHref?: string;
  showNav?: boolean;
}

export default function Header({
  waText = "Quero agendar",
  waLabel = "FALAR NO WHATSAPP",
  homeHref = "/",
  showNav = false,
}: HeaderProps) {
  const waUrl = `${WA_BASE}?text=${encodeURIComponent(waText)}`;

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 200,
        padding: "0.75rem clamp(1rem, 4vw, 1.5rem)",
        background: "rgba(255,255,255,0.96)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--linha)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "0.75rem",
        flexWrap: "wrap",
      }}
    >
      <Link href={homeHref} style={{ display: "block", lineHeight: 0 }}>
        <Image
          src="/logo.png"
          alt="Lilith Estética Personalizada"
          width={160}
          height={52}
          priority
          style={{ height: "clamp(42px, 8vw, 52px)", width: "auto", objectFit: "contain" }}
        />
      </Link>

      {showNav && (
        <nav
          style={{
            display: "none",
            alignItems: "center",
            gap: "1.5rem",
          }}
          aria-label="Navegação principal"
          className="header-nav-desktop"
        >
          <Link href="/#procedimentos" style={{ color: "var(--cor-texto)", textDecoration: "none", fontSize: "0.9rem", fontWeight: 500 }}>PROCEDIMENTOS</Link>
          <Link href="/#protocolos" style={{ color: "var(--cor-texto)", textDecoration: "none", fontSize: "0.9rem", fontWeight: 500 }}>PROTOCOLOS</Link>
          <Link href="/#sobre" style={{ color: "var(--cor-texto)", textDecoration: "none", fontSize: "0.9rem", fontWeight: 500 }}>SOBRE</Link>
          <Link href="/#localizacao" style={{ color: "var(--cor-texto)", textDecoration: "none", fontSize: "0.9rem", fontWeight: 500 }}>UNIDADES</Link>
        </nav>
      )}

      <a href={waUrl} className="btn btn-whatsapp" target="_blank" rel="noopener noreferrer">
        {waLabel}
      </a>
    </header>
  );
}

import Link from "next/link";

const WA = "https://wa.me/5511999999999";
const MAPS = "https://www.google.com/maps/search/Rua+das+Perobas+225+S%C3%A3o+Paulo+SP";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <h4 className="font-display">Institucional</h4>
          <ul>
            <li><Link href="/#sobre">Sobre a clínica</Link></li>
            <li><Link href="/#procedimentos">Procedimentos</Link></li>
            <li><Link href="/#agendar">Contato</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display">Procedimentos</h4>
          <ul>
            <li><Link href="/criolipolise-297">Criolipólise</Link></li>
            <li><Link href="/#procedimentos">Botox</Link></li>
            <li><Link href="/#procedimentos">Harmonização de glúteos</Link></li>
            <li><Link href="/#procedimentos">Bioestimuladores</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display">Contato</h4>
          <ul>
            <li>
              <a href={WA} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            </li>
            <li>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
            </li>
            <li>
              <a href={MAPS} target="_blank" rel="noopener noreferrer">Endereço</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>Lilith Estética Personalizada — São Paulo, SP</p>
      </div>
    </footer>
  );
}

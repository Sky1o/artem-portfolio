import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import '../styles/portfolio.css';

function PortfolioPage() {
  return (
    <div className="portfolio-page">
      <Header />

      <main>
        <HeroSection />
      </main>

      <footer className="portfolio-footer">© 2026 Artem Lobkov</footer>
    </div>
  );
}

export default PortfolioPage;

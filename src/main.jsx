import React from "react";
import { createRoot } from "react-dom/client";
import {
  Gamepad2,
  Headphones,
  Radio,
  Tv,
  CreditCard,
  Search,
  UserRound,
  Wallet,
  Menu,
  ChevronLeft,
  Sparkles,
} from "lucide-react";
import "./styles.css";

const categories = [
  {
    title: "شحن الألعاب",
    subtitle: "اشحن ألعابك المفضلة",
    icon: Gamepad2,
    className: "games",
  },
  {
    title: "شحن التطبيقات",
    subtitle: "تطبيقات الشات والصوت",
    icon: Headphones,
    className: "apps",
  },
  {
    title: "اشتراكات التلفاز",
    subtitle: "ترفيه ومشاهدة بلا حدود",
    icon: Tv,
    className: "tv",
  },
  {
    title: "بطاقات الدفع",
    subtitle: "بطاقات رقمية متنوعة",
    icon: CreditCard,
    className: "cards",
  },
];

function App() {
  return (
    <div className="app" dir="rtl">
      <header className="topbar">
        <button className="icon-button" aria-label="القائمة">
          <Menu />
        </button>

        <a className="brand" href="/">
          <span className="brand-mark">R</span>
          <span>RAAD<span className="brand-light">STORE</span></span>
        </a>

        <div className="header-actions">
          <button className="icon-button" aria-label="حسابي">
            <UserRound />
          </button>
          <button className="icon-button" aria-label="المحفظة">
            <Wallet />
          </button>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <span className="eyebrow">
              <Sparkles size={15} /> عالمك الرقمي يبدأ هنا
            </span>
            <h1>
              كل شحناتك
              <br />
              <span>في مكان واحد</span>
            </h1>
            <p>
              شحن الألعاب والتطبيقات والاشتراكات الرقمية
              بسهولة وأمان.
            </p>
            <a className="hero-button" href="#categories">
              اكتشف المتجر <ChevronLeft size={18} />
            </a>
          </div>
          <div className="hero-decoration">
            <div className="gold-orbit orbit-one" />
            <div className="gold-orbit orbit-two" />
            <div className="hero-letter">R</div>
          </div>
        </section>

        <section className="search-section">
          <Search size={20} />
          <input
            type="search"
            placeholder="ابحث عن لعبة أو تطبيق أو اشتراك..."
            aria-label="البحث في المتجر"
          />
        </section>

        <section className="categories-section" id="categories">
          <div className="section-heading">
            <div>
              <span className="section-kicker">تسوق بسهولة</span>
              <h2>أقسام المتجر</h2>
            </div>
            <span className="heading-line" />
          </div>

          <div className="category-grid">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <article
                  className={`category-card ${category.className}`}
                  key={category.title}
                >
                  <div className="category-art">
                    <Icon size={46} strokeWidth={1.4} />
                  </div>
                  <div className="category-info">
                    <h3>{category.title}</h3>
                    <p>{category.subtitle}</p>
                  </div>
                  <span className="category-arrow">
                    <ChevronLeft size={19} />
                  </span>
                </article>
              );
            })}
          </div>
        </section>

        <section className="discover">
          <div className="discover-icon">
            <Sparkles size={30} />
          </div>
          <div>
            <span>RAADSTORE</span>
            <h2>اكتشف المزيد</h2>
            <p>عروض وخدمات رقمية جديدة في مكان واحد.</p>
          </div>
          <ChevronLeft className="discover-arrow" size={24} />
        </section>
      </main>

      <footer>
        <span className="footer-brand">RAADSTORE</span>
        <p>وجهتك للشحن والخدمات الرقمية</p>
        <small>© 2026 RAADSTORE. جميع الحقوق محفوظة.</small>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);

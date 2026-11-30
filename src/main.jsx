import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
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
    image: "https://images.unsplash.com/photo-1593305841991-05c4f7c8f6b5?auto=format&fit=crop&w=500&q=85",
    className: "games",
  },
  {
    title: "شحن التطبيقات",
    subtitle: "تطبيقات الشات والصوت",
    image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=500&q=85",
    className: "apps",
  },
  {
    title: "اشتراكات التلفاز",
    subtitle: "ترفيه ومشاهدة بلا حدود",
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=500&q=85",
    className: "tv",
  },
  {
    title: "بطاقات الدفع",
    subtitle: "بطاقات رقمية متنوعة",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=500&q=85",
    className: "cards",
  },
];

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const filteredCategories = useMemo(() => {
    const normalized = searchTerm.trim().toLocaleLowerCase("ar");
    if (!normalized) return categories;
    return categories.filter((category) =>
      (category.title + " " + category.subtitle).toLocaleLowerCase("ar").includes(normalized)
    );
  }, [searchTerm]);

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
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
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
            {filteredCategories.map((category) => {
              return (
                <article
                  className={`category-card ${category.className}`}
                  key={category.title}
                >
                  <div className="category-art">
                    <img
                      className="category-image"
                      src={category.image}
                      alt={category.title}
                      loading="lazy"
                    />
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
          {filteredCategories.length === 0 && (
            <p className="empty-search" role="status">
              مفيش قسم مطابق لبحثك. جرّب كلمة تانية.
            </p>
          )}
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

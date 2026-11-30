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
    id: "games",
    title: "شحن الألعاب",
    subtitle: "اشحن ألعابك المفضلة",
    image: "https://images.unsplash.com/photo-1593305841991-05c4f7c8f6b5?auto=format&fit=crop&w=500&q=85",
    className: "games",
  },
  {
    id: "apps",
    title: "شحن التطبيقات",
    subtitle: "تطبيقات الشات والصوت",
    image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=500&q=85",
    className: "apps",
  },
  {
    id: "tv",
    title: "اشتراكات التلفاز",
    subtitle: "ترفيه ومشاهدة بلا حدود",
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=500&q=85",
    className: "tv",
  },
  {
    id: "cards",
    title: "بطاقات الدفع",
    subtitle: "بطاقات رقمية متنوعة",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=500&q=85",
    className: "cards",
  },
];

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePanel, setActivePanel] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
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
        <button className="icon-button" aria-label="القائمة" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          <Menu />
        </button>

        <a className="brand" href="/">
          <span className="brand-mark">R</span>
          <span>RAAD<span className="brand-light">STORE</span></span>
        </a>

        <div className="header-actions">
          <button className="icon-button" aria-label="حسابي" onClick={() => setActivePanel("account")}>
            <UserRound />
          </button>
          <button className="icon-button" aria-label="المحفظة" onClick={() => setActivePanel("wallet")}>
            <Wallet />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="menu-backdrop" onClick={() => setMenuOpen(false)}>
          <nav className="menu-drawer" aria-label="القائمة الرئيسية" onClick={(event) => event.stopPropagation()}>
            <div className="drawer-heading"><strong>RAADSTORE</strong><button className="drawer-close" onClick={() => setMenuOpen(false)} aria-label="إغلاق القائمة">×</button></div>
            <a href="#categories" onClick={() => setMenuOpen(false)}>أقسام المتجر</a>
            <a href="#discover" onClick={() => setMenuOpen(false)}>اكتشف المزيد</a>
            <button onClick={() => { setMenuOpen(false); setActivePanel("account"); }}>حسابي</button>
            <button onClick={() => { setMenuOpen(false); setActivePanel("wallet"); }}>المحفظة</button>
          </nav>
        </div>
      )}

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
                <button
                  type="button"
                  className={`category-card ${category.className}`}
                  key={category.title}
                  onClick={() => setSelectedCategory(category)}
                  aria-label={`فتح قسم ${category.title}`}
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
                </button>
              );
            })}
          </div>
          {filteredCategories.length === 0 && (
            <p className="empty-search" role="status">
              مفيش قسم مطابق لبحثك. جرّب كلمة تانية.
            </p>
          )}
        </section>

        <a className="discover" id="discover" href="#categories">
          <div className="discover-icon">
            <Sparkles size={30} />
          </div>
          <div>
            <span>RAADSTORE</span>
            <h2>اكتشف المزيد</h2>
            <p>عروض وخدمات رقمية جديدة في مكان واحد.</p>
          </div>
          <ChevronLeft className="discover-arrow" size={24} />
        </a>
      </main>

      {(activePanel || selectedCategory) && (
        <div className="panel-backdrop" onClick={() => { setActivePanel(""); setSelectedCategory(null); }}>
          <section className="action-panel" role="dialog" aria-modal="true" aria-labelledby="panel-title" onClick={(event) => event.stopPropagation()}>
            <button className="panel-close" onClick={() => { setActivePanel(""); setSelectedCategory(null); }} aria-label="إغلاق">×</button>
            <span className="panel-kicker">RAADSTORE</span>
            <h2 id="panel-title">{selectedCategory ? selectedCategory.title : activePanel === "account" ? "حسابي" : "المحفظة"}</h2>
            {selectedCategory?.id === "apps" ? (
              <>
                <p>اختار نوع التطبيق الذي تريد استكشافه:</p>
                <div className="panel-options">
                  <button onClick={() => setSelectedCategory({ ...selectedCategory, id: "voice", title: "التطبيقات الصوتية", subtitle: "تطبيقات الشات والصوت" })}>التطبيقات الصوتية</button>
                  <button onClick={() => setSelectedCategory({ ...selectedCategory, id: "live", title: "تطبيقات اللايف", subtitle: "منصات البث واللايف" })}>تطبيقات اللايف</button>
                </div>
                <p className="panel-note">سيظهر كتالوج المنتجات بعد إتمام ربط المورد ومراجعة الأسعار.</p>
              </>
            ) : selectedCategory ? (
              <p className="panel-note">القسم ظاهر في المتجر. سيتم عرض المنتجات والأسعار بعد تجهيز الكتالوج وربط المورد بأمان.</p>
            ) : activePanel === "account" ? (
              <p className="panel-note">تسجيل الدخول وإنشاء الحسابات سيتم تفعيلها في مرحلة الحسابات، بعد تجهيز النظام الخلفي.</p>
            ) : (
              <p className="panel-note">المحفظة والإيداع سيُفعّلان بعد إعداد وسائل الدفع والتحقق المالي. لا توجد معاملات مالية مفعّلة حاليًا.</p>
            )}
          </section>
        </div>
      )}

      <footer>
        <span className="footer-brand">RAADSTORE</span>
        <p>وجهتك للشحن والخدمات الرقمية</p>
        <small>© 2026 RAADSTORE. جميع الحقوق محفوظة.</small>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);

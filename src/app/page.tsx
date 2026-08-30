"use client";

import { useState, useEffect, useRef } from "react";

const NAV_LINKS = [
  { label: "Women", href: "#" },
  { label: "Men", href: "#" },
  { label: "Kids", href: "#" },
  { label: "Collections", href: "#" },
];

function BrandWordmark() {
  return (
    <div className="brand-wordmark" aria-label="Edenberry home">
      <span className="brand-name">EDEN</span>
      <span className="brand-name brand-name-secondary">BERRY</span>
    </div>
  );
}

function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroCollections.length);
    }, 4000); // Change image every 4 seconds
    return () => {
      if (intervalRef.current !== null) clearInterval(intervalRef.current);
    };
  }, [currentIndex]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <div className="hero-carousel">
      <div className="carousel-container">
        {heroCollections.map((collection, index) => (
          <div
            key={collection.name}
            className={`carousel-slide ${index === currentIndex ? "active" : ""}`}
            style={{ backgroundImage: `url(${collection.image})` }}
          />
        ))}
      </div>
      <div className="carousel-overlay">
        <h3>{heroCollections[currentIndex].name}</h3>
      </div>
      <div className="carousel-dots">
        {heroCollections.map((_, index) => (
          <button
            key={index}
            className={`dot ${index === currentIndex ? "active" : ""}`}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="brand" aria-label="Edenberry home">
          <BrandWordmark />
        </div>

        <nav className="main-nav" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button className="icon-button" aria-label="Search">
            ⌕
          </button>
        </div>

        <button className="mobile-menu" aria-label="Open menu">
          ☰
        </button>
      </div>
    </header>
  );
}

interface Category {
  name: string;
  caption: string;
  image: string;
}

interface HeroCollection {
  name: string;
  image: string;
}

interface Product {
  name: string;
  price: string;
  image: string;
}

const categoryProducts: Record<string, Product[]> = {
  Women: [
    {
      name: "Floral Midi Dress",
      price: "₹1,199",
      image:
        "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=800&h=1000&q=80",
    },
    {
      name: "Cotton Kurta Set",
      price: "₹1,499",
      image:
        "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&h=1000&q=80",
    },
    {
      name: "Linen Wrap Top",
      price: "₹899",
      image:
        "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?auto=format&fit=crop&w=800&h=1000&q=80",
    },
    {
      name: "Pleated Skirt",
      price: "₹1,099",
      image:
        "https://images.unsplash.com/photo-1583496661160-fb5886a13d44?auto=format&fit=crop&w=800&h=1000&q=80",
    },
  ],
  Men: [
    {
      name: "Oxford Formal Shirt",
      price: "₹1,299",
      image:
        "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&h=1000&q=80",
    },
    {
      name: "Slim Fit Chinos",
      price: "₹1,499",
      image:
        "https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=800&h=1000&q=80",
    },
    {
      name: "Crew Neck Tee",
      price: "₹599",
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&h=1000&q=80",
    },
    {
      name: "Denim Jacket",
      price: "₹2,199",
      image:
        "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=800&h=1000&q=80",
    },
  ],
  Kids: [
    {
      name: "Dungaree Set",
      price: "₹999",
      image:
        "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=800&h=1000&q=80",
    },
    {
      name: "Cartoon Print Tee",
      price: "₹499",
      image:
        "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&h=1000&q=80",
    },
    {
      name: "Party Frock",
      price: "₹1,199",
      image:
        "https://images.unsplash.com/photo-1622290349449-1099a1abe75c?auto=format&fit=crop&w=800&h=1000&q=80",
    },
    {
      name: "Winter Hoodie",
      price: "₹899",
      image:
        "https://images.unsplash.com/photo-1602293589930-45aad59ba3ab?auto=format&fit=crop&w=800&h=1000&q=80",
    },
  ],
};

const categories: Category[] = [
  {
    name: "Women",
    caption: "Soft tailoring",
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Men",
    caption: "Clean essentials",
    image:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Kids",
    caption: "Playful styles",
    image:
      "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=900&q=80",
  },
];

const heroCollections: HeroCollection[] = [
  {
    name: "Men",
    image:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&h=600&q=85",
  },
  {
    name: "Women",
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&h=600&q=85",
  },
  {
    name: "Kids",
    image:
      "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=800&h=600&q=85",
  },
  {
    name: "Stroller",
    image:
      "https://images.unsplash.com/photo-1539893147390-a9c1d69f00be?auto=format&fit=crop&w=800&h=600&q=85",
  },
  {
    name: "Toys",
    image:
      "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=800&h=600&q=85",
  },
  {
    name: "Beddings",
    image:
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&h=600&q=85",
  },
];

const featuredProducts: Product[] = [
  {
    name: "Cotton Layered Dress",
    price: "₹799",
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Classic Linen Set",
    price: "₹999",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Everyday Tee",
    price: "₹599",
    image:
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Weekend Tote",
    price: "₹1,299",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
  },
];

function CategoryCard({
  category,
  selected,
  onSelect,
}: {
  category: Category;
  selected: boolean;
  onSelect: (name: string) => void;
}) {
  return (
    <article
      className={`category-card ${selected ? "selected" : ""}`}
      onClick={() => onSelect(category.name)}
    >
      <div
        className="category-image"
        style={{ backgroundImage: `url(${category.image})` }}
        aria-label={`${category.name} category`}
      />
      <div className="category-copy">
        <h3>{category.name}</h3>
        <span>{category.caption}</span>
      </div>
    </article>
  );
}

function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card">
      <div
        className="product-image"
        style={{ backgroundImage: `url(${product.image})` }}
        aria-label={product.name}
      />
      <div className="product-info">
        <h3>{product.name}</h3>
        <span>{product.price}</span>
      </div>
    </article>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <h3>EDENBERRY</h3>
          <div className="footer-links">
            {NAV_LINKS.filter((l) => l.label !== "Collections").map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4>Contact</h4>
          <ul>
            <li>+91 84369 40205</li>
            <li>hello@edenberry.in</li>
          </ul>
        </div>

        <div>
          <h4>Social</h4>
          <ul>
            <li><a href="#">Instagram</a></li>
            <li><a href="#">WhatsApp</a></li>
            <li><a href="#">Facebook</a></li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        © 2026 Edenberry Collections
      </div>
    </footer>
  );
}

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const items = selectedCategory ? categoryProducts[selectedCategory] : null;

  const handleSelectCategory = (name: string) => {
    setSelectedCategory((prev) => (prev === name ? null : name));
    document
      .getElementById("category-items")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="page-shell">
      <SiteHeader />

      <main>
        <section className="hero-section">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">NEW SEASON COLLECTION</p>
              <h1>Style made for everyday living.</h1>
              <p className="hero-text">
                Elevated essentials and joyful pieces for the whole family — designed
                to feel effortless, polished, and personal.
              </p>
              <div className="hero-actions">
                <a href="#" className="primary-btn">
                  Explore Collection
                </a>
              </div>
            </div>

            <div className="hero-visual" aria-label="Featured style imagery">
              <HeroCarousel />
            </div>
          </div>
        </section>

        <section className="categories-section container">
          <div className="section-heading">
            <p>Shop by category</p>
          </div>

          <div className="category-grid">
            {categories.map((category) => (
              <CategoryCard
                key={category.name}
                category={category}
                selected={selectedCategory === category.name}
                onSelect={handleSelectCategory}
              />
            ))}
          </div>

          {selectedCategory && items && (
            <div className="category-items" id="category-items">
              <div className="category-items-heading">
                <h3>{selectedCategory}</h3>
                <span>A few picks from our {selectedCategory.toLowerCase()} range</span>
              </div>
              <div className="product-grid">
                {items.map((product) => (
                  <ProductCard key={product.name} product={product} />
                ))}
              </div>
            </div>
          )}
        </section>

        <section className="featured-section container">
          <div className="section-heading align-left">
            <p>Featured</p>
          </div>

          <div className="product-grid">
            {featuredProducts.map((product) => (
              <ProductCard key={product.name} product={product} />
            ))}
          </div>
        </section>

        <section className="kids-banner">
          <div className="container kids-inner">
            <div className="kids-copy">
              <p className="eyebrow">Little ones, big style</p>
              <h2>Playful pieces for everyday adventures.</h2>
              <a href="#" className="secondary-btn">
                Shop Kids Collection
              </a>
            </div>
          </div>
        </section>

        <section className="visit-us-section container">
          <div className="visit-us-panel">
            <p className="eyebrow">Visit our store</p>
            <h2>Come see us in person</h2>
            <div className="address-content">
              <div className="address-block">
                <h3>EdenBerry Collections</h3>
                <p>Kansaripara (Near Bank Of Baroda)</p>
                <p>Kalna, Purba Bardhaman</p>
                <p>Pin - 713409</p>
                <p>West Bengal</p>
              </div>
              <div className="visit-actions">
                <a
                  href="https://maps.google.com/?q=EdenBerry+Collections+Kansaripara+Kalna+Purba+Bardhaman+713409"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="primary-btn"
                >
                  View on Google Maps
                </a>
                <a href="https://wa.me/918436940205" className="primary-btn">
                  WhatsApp us
                </a>
              </div>
            </div>
          </div>
        </section>

      </main>

      <SiteFooter />
    </div>
  );
}

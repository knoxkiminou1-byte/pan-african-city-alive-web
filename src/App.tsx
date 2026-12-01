import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Check,
  ExternalLink,
  Filter,
  Heart,
  Mail,
  MapPin,
  Menu,
  Minus,
  Music2,
  PackageOpen,
  Phone,
  Plus,
  Search,
  Send,
  ShoppingBag,
  Sparkles,
  Trash2,
  User,
  Volume2,
  VolumeX,
  X
} from "lucide-react";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";

type ProductCategory = "Art & Masks" | "Carvings" | "Textiles" | "Garments" | "Jewelry" | "Body Care" | "Books & Oils" | "Gifts";
type EventKind = "legacy" | "drumming" | "storytelling" | "jewelry";

interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  image: string;
  priceLabel: string;
  badge: string;
  description: string;
  detail: string;
}

interface Program {
  id: EventKind;
  title: string;
  image: string;
  dateLabel: string;
  timeLabel: string;
  location: string;
  description: string;
}

interface Collection {
  title: ProductCategory;
  image: string;
  description: string;
}

const image = (name: string) => `/images/final/${name}`;
const clientImage = (name: string) => `/images/client/${name}`;
const storeImage = (name: string) => `/images/store/${name}`;
const drumAudioPath = "/audio/village-drums-of-freedom.ogg";
const storeEmail = "panafricancity@gmail.com";
const storePhone = "(650) 630-5274";

const products: Product[] = [
  {
    id: "painted-gallery-mask",
    name: "Mask Wall Piece",
    category: "Art & Masks",
    image: storeImage("categories/masks-wall-left.jpg"),
    priceLabel: "Price confirmed by store",
    badge: "In-store item",
    description: "A mask wall piece for a home, office, entry shelf, or collector corner.",
    detail: "Add it to your bag and send the store a request. Mama Keisha can confirm availability, price, and pickup."
  },
  {
    id: "wood-carving-trio",
    name: "Carved Figure",
    category: "Carvings",
    image: storeImage("details/sculpture-story.jpg"),
    priceLabel: "Price confirmed by store",
    badge: "Ask to buy",
    description: "A carved figure from the kind of dense object displays people come here to see in person.",
    detail: "Use the bag to request this piece, then confirm the exact item, price, and pickup with the store."
  },
  {
    id: "kente-cloth-fold",
    name: "Mud Cloth Textile",
    category: "Textiles",
    image: storeImage("categories/mudcloth-mali-display.jpg"),
    priceLabel: "Price confirmed by store",
    badge: "Ask to buy",
    description: "Mud cloth and African textiles for wearing, gifting, display, or home styling.",
    detail: "Send a request so the store can confirm what textile pieces are currently available."
  },
  {
    id: "mudcloth-textile-bundle",
    name: "Textile Shelf Finds",
    category: "Textiles",
    image: clientImage("real-textile-shelf.jpg"),
    priceLabel: "Price confirmed by store",
    badge: "In-store item",
    description: "A warm textile bundle for home, display, fashion styling, and gifting.",
    detail: "Textile sizes and available patterns can change. Request the item and the store will confirm details."
  },
  {
    id: "garment-rail-edit",
    name: "Garments & Wraps",
    category: "Garments",
    image: clientImage("real-hood-model.jpg"),
    priceLabel: "Price confirmed by store",
    badge: "Ask to buy",
    description: "Colorful apparel, wraps, and wearable culture from the store.",
    detail: "Send your request with size or color notes and the store can confirm what is on hand."
  },
  {
    id: "beaded-necklace-set",
    name: "Jewelry & Beads",
    category: "Jewelry",
    image: storeImage("categories/jewelry-display-wide.jpg"),
    priceLabel: "Price confirmed by store",
    badge: "In-store item",
    description: "Beads, jewelry, and counter pieces with color, texture, and personality.",
    detail: "Jewelry availability changes piece by piece. Request the item and ask about matching earrings or bracelets."
  },
  {
    id: "shea-butter-jar",
    name: "Shea Butter",
    category: "Body Care",
    image: storeImage("categories/african-body-care.jpg"),
    priceLabel: "Price confirmed by store",
    badge: "Body care",
    description: "A clean body-care shelf treatment for shea butter, oils, and daily care.",
    detail: "Ask what sizes are available right now. The store can confirm price and pickup."
  },
  {
    id: "black-soap-stack",
    name: "African Black Soap",
    category: "Body Care",
    image: storeImage("categories/african-body-care.jpg"),
    priceLabel: "Price confirmed by store",
    badge: "Body care",
    description: "A tactile soap stack with warm lighting and clear retail framing.",
    detail: "Request African black soap and the store can confirm what is on the shelf."
  },
  {
    id: "books-incense-set",
    name: "Books & Incense",
    category: "Books & Oils",
    image: clientImage("real-books-shelf.jpg"),
    priceLabel: "Price confirmed by store",
    badge: "Ask to buy",
    description: "A cultural-resource bundle joining books, scent, and counter discovery.",
    detail: "Ask about books, oils, incense, or a gift combination and the store can confirm current options."
  },
  {
    id: "oil-discovery-bar",
    name: "Oils & Small Care Items",
    category: "Books & Oils",
    image: storeImage("categories/african-body-care.jpg"),
    priceLabel: "Price confirmed by store",
    badge: "Ask to buy",
    description: "Oils, incense, and small giftable care items from the store.",
    detail: "Use the notes field at checkout to ask for a specific scent or item type."
  },
  {
    id: "gallery-wall-consult",
    name: "Gallery Wall Consultation",
    category: "Art & Masks",
    image: clientImage("real-mask-wall-wide.jpg"),
    priceLabel: "By request",
    badge: "Custom request",
    description: "A service-style listing for curating a home or office wall with cultural objects.",
    detail: "For bigger art decisions, send a request and start the conversation directly with the store."
  },
  {
    id: "heritage-gift-bundle",
    name: "Gift Finds",
    category: "Gifts",
    image: storeImage("gallery/gallery-04.jpg"),
    priceLabel: "Price confirmed by store",
    badge: "Gift request",
    description: "A curated gift path for baskets, small art objects, jewelry, books, and oils.",
    detail: "Tell Mama Keisha who the gift is for and the store can help pull together the right pieces."
  }
];

const collections: Collection[] = [
  {
    title: "Art & Masks",
    image: storeImage("categories/masks-wall-right.jpg"),
    description: "Masks, gallery walls, object stories, and collector pieces."
  },
  {
    title: "Carvings",
    image: storeImage("details/sculpture-story.jpg"),
    description: "Wood figures, tabletop art, ritual objects, and home display."
  },
  {
    title: "Textiles",
    image: storeImage("categories/mudcloth-mali-display.jpg"),
    description: "Kente cloth, mudcloth, folded fabric, and textile storytelling."
  },
  {
    title: "Garments",
    image: clientImage("real-hood-model.jpg"),
    description: "Wearable culture, wraps, shirts, dresses, and statement apparel."
  },
  {
    title: "Jewelry",
    image: storeImage("categories/jewelry-beads-close.jpg"),
    description: "Beads, bracelets, necklaces, earrings, and counter treasures."
  },
  {
    title: "Body Care",
    image: storeImage("categories/african-body-care.jpg"),
    description: "Shea butter, black soap, oils, and daily care rituals."
  },
  {
    title: "Books & Oils",
    image: clientImage("real-books-shelf.jpg"),
    description: "Books, resources, incense, fragrance, and learning goods."
  },
  {
    title: "Gifts",
    image: clientImage("real-doll-basket.jpg"),
    description: "Curated bundles and small objects for meaningful giving."
  }
];

const programs: Program[] = [
  {
    id: "legacy",
    title: "Open House & Legacy Relaunch",
    image: image("event-open-house-generated.jpg"),
    dateLabel: "Next date to confirm",
    timeLabel: "Program format ready",
    location: "1848 Bay Road, East Palo Alto",
    description: "A community welcome, founder-story wall, shop tour, and retail relaunch moment."
  },
  {
    id: "drumming",
    title: "African Drumming & Dance",
    image: image("event-drumming-generated.jpg"),
    dateLabel: "Workshop lane",
    timeLabel: "Dates to confirm",
    location: "Gallery / performance area",
    description: "A low-barrier cultural program that turns the store into an active gathering space."
  },
  {
    id: "storytelling",
    title: "African Storytelling Evening",
    image: image("event-storytelling-generated.jpg"),
    dateLabel: "Story circle",
    timeLabel: "Dates to confirm",
    location: "Founder wall and gallery",
    description: "Founder-led and guest-led stories around objects, origin, memory, and belonging."
  },
  {
    id: "jewelry",
    title: "Jewelry Making Workshop",
    image: image("event-jewelry-generated.jpg"),
    dateLabel: "Hands-on class",
    timeLabel: "Dates to confirm",
    location: "Workshop table",
    description: "A tactile workshop path connected to the jewelry, beadwork, and gift categories."
  }
];

const categories = ["All", ...collections.map((collection) => collection.title)] as const;
type CategoryFilter = (typeof categories)[number];

const navItems = [
  ["Story", "/#story"],
  ["Bio", "/bio"],
  ["Shop", "/#shop"],
  ["Events", "/#events"],
  ["Gallery", "/#gallery"],
  ["Visit", "/#visit"]
] as const;

function useDrumLoop(enabled: boolean) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = audioRef.current ?? new Audio(drumAudioPath);
    audioRef.current = audio;
    audio.loop = true;
    audio.volume = 0.34;

    if (!enabled) {
      audio.pause();
      return;
    }

    void audio.play().catch(() => {
      audio.pause();
    });

    return () => {
      audio.pause();
    };
  }, [enabled]);
}

function App() {
  const isBioPage = window.location.pathname === "/bio";
  const [introVisible, setIntroVisible] = useState(false);
  const [introOpening, setIntroOpening] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [checkoutDone, setCheckoutDone] = useState(false);
  const [activeProgram, setActiveProgram] = useState<Program | null>(null);
  const [rsvpDone, setRsvpDone] = useState(false);
  const [drumsOn, setDrumsOn] = useState(false);

  useDrumLoop(drumsOn);

  useEffect(() => {
    if (introVisible || !window.location.hash) return;
    const hash = window.location.hash.slice(1);
    const timers: number[] = [];
    const scrollToHash = () => {
      const target = document.getElementById(hash);
      if (!target) return;
      const headerOffset = 118;
      const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerOffset);
      window.scrollTo(0, top);
      document.documentElement.scrollTop = top;
      document.body.scrollTop = top;
    };

    const frame = window.requestAnimationFrame(() => {
      [80, 220, 520, 940, 1400].forEach((delay) => {
        timers.push(window.setTimeout(scrollToHash, delay));
      });
    });

    return () => {
      window.cancelAnimationFrame(frame);
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [introVisible]);

  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory = activeCategory === "All" || product.category === activeCategory;
      const matchesSearch = !query || [product.name, product.category, product.description].some((value) => value.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchTerm]);

  const cartItems = useMemo(
    () =>
      products
        .filter((product) => cart[product.id])
        .map((product) => ({ product, quantity: cart[product.id] })),
    [cart]
  );

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  function openSite() {
    if (introOpening) return;
    setIntroOpening(true);
    window.setTimeout(() => setIntroVisible(false), 1180);
  }

  function addToCart(product: Product, quantity = 1) {
    setCart((current) => ({ ...current, [product.id]: (current[product.id] ?? 0) + quantity }));
    setCheckoutDone(false);
    setCartOpen(true);
  }

  function setQuantity(productId: string, quantity: number) {
    setCart((current) => {
      const next = { ...current };
      if (quantity <= 0) delete next[productId];
      else next[productId] = quantity;
      return next;
    });
  }

  function handleCheckout(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const itemLines = cartItems.map(({ product, quantity }) => `- ${quantity} x ${product.name} (${product.priceLabel})`).join("\n");
    const body = [
      "Hi Mama Keisha,",
      "",
      "I want to ask about buying these items from Pan African City Alive:",
      itemLines,
      "",
      `Name: ${form.get("name") ?? ""}`,
      `Email: ${form.get("email") ?? ""}`,
      `Preferred pickup date: ${form.get("pickupDate") ?? ""}`,
      `Notes: ${form.get("notes") ?? ""}`,
      "",
      "Please confirm availability, price, and pickup details."
    ].join("\n");
    window.location.href = `mailto:${storeEmail}?subject=${encodeURIComponent("Pan African City Alive order request")}&body=${encodeURIComponent(body)}`;
    setCheckoutDone(true);
  }

  function handleContactRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const body = [
      "Hi Mama Keisha,",
      "",
      `${form.get("message") ?? ""}`,
      "",
      `Name: ${form.get("name") ?? ""}`,
      `Email: ${form.get("email") ?? ""}`
    ].join("\n");
    window.location.href = `mailto:${storeEmail}?subject=${encodeURIComponent("Pan African City Alive inquiry")}&body=${encodeURIComponent(body)}`;
  }

  function handleRsvp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setRsvpDone(true);
  }

  return (
    <div className="app-shell">
      {introVisible && <IntroOverlay isOpening={introOpening} onOpen={openSite} />}
      <Header
        cartCount={cartCount}
        drumsOn={drumsOn}
        menuOpen={menuOpen}
        onCart={() => setCartOpen(true)}
        onMenu={() => setMenuOpen((value) => !value)}
        onToggleDrums={() => setDrumsOn((value) => !value)}
      />
      {menuOpen && <MobileNav onClose={() => setMenuOpen(false)} />}

      <main>
        {isBioPage ? (
          <>
            <Bio />
            <Visit onContact={handleContactRequest} />
          </>
        ) : (
          <>
            <Hero onShop={() => document.querySelector("#shop")?.scrollIntoView({ behavior: "smooth" })} />
            <Story />
            <Bio />
            <Collections activeCategory={activeCategory} onSelect={setActiveCategory} />
            <Shop
              activeCategory={activeCategory}
              products={filteredProducts}
              searchTerm={searchTerm}
              onAdd={addToCart}
              onCategory={setActiveCategory}
              onSearch={setSearchTerm}
              onSelect={setSelectedProduct}
            />
            <Events onRsvp={(program) => {
              setActiveProgram(program);
              setRsvpDone(false);
            }} />
            <Gallery />
            <Visit onContact={handleContactRequest} />
          </>
        )}
      </main>

      <Footer />

      {selectedProduct && <ProductModal product={selectedProduct} onAdd={addToCart} onClose={() => setSelectedProduct(null)} />}
      {cartOpen && (
        <CartDrawer
          checkoutDone={checkoutDone}
          items={cartItems}
          onCheckout={handleCheckout}
          onClose={() => setCartOpen(false)}
          onQuantity={setQuantity}
        />
      )}
      {activeProgram && (
        <RsvpModal
          done={rsvpDone}
          program={activeProgram}
          onClose={() => setActiveProgram(null)}
          onSubmit={handleRsvp}
        />
      )}
    </div>
  );
}

function IntroOverlay({ isOpening, onOpen }: { isOpening: boolean; onOpen: () => void }) {
  return (
    <div className={`intro-overlay ${isOpening ? "is-opening" : ""}`}>
      <img className="intro-image" src="/images/generated-mask-store.png" alt="Colorful Pan African City Alive store interior" />
      <div className="intro-scrim" aria-hidden="true" />
      <button className="mask-opener" type="button" aria-label="Enter Pan African City Alive" onClick={onOpen}>
        <span className="intro-mask-wrap" aria-hidden="true">
          <img className="intro-mask-cutout" src={image("hero-cream-mask-cutout.png")} alt="" />
          <svg className="mask-lips" viewBox="0 0 240 82" preserveAspectRatio="none">
            <defs>
              <linearGradient id="lipFill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#ff5b42" />
                <stop offset="0.5" stopColor="#bf1f2a" />
                <stop offset="1" stopColor="#5a1725" />
              </linearGradient>
              <linearGradient id="lipGold" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="#f5cc5b" stopOpacity="0.2" />
                <stop offset="0.5" stopColor="#ffe88a" stopOpacity="0.78" />
                <stop offset="1" stopColor="#f5cc5b" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            <path className="lip-shadow" d="M10 42C45 10 84 11 120 33C156 11 197 10 230 42C194 48 155 48 120 43C84 48 46 48 10 42Z" />
            <ellipse className="lip-mouth-open" cx="120" cy="48" rx="92" ry="15" />
            <path className="lip-upper" d="M8 40C45 7 84 10 120 32C156 10 198 7 232 40C198 47 158 48 120 42C82 48 45 47 8 40Z" />
            <path className="lip-lower" d="M12 43C50 66 88 73 120 58C152 73 191 66 228 43C192 83 49 83 12 43Z" />
            <path className="lip-center" d="M17 42C58 34 94 35 120 43C146 35 181 34 223 42" />
            <path className="lip-gold-line" d="M38 31C68 22 96 25 120 37C144 25 174 22 204 31" />
            <ellipse className="lip-highlight left" cx="75" cy="31" rx="28" ry="5" />
            <ellipse className="lip-highlight right" cx="166" cy="31" rx="28" ry="5" />
          </svg>
        </span>
      </button>
      <div className="intro-panel">
        <LogoMark />
        <strong>Welcome to Pan African City Alive.</strong>
        <p>Come inside the Bay Road store: colorful, welcoming, shoppable, and rooted in Mama Keisha&apos;s story.</p>
        <button className="button primary" type="button" onClick={onOpen}>
          <Sparkles aria-hidden="true" size={18} />
          Enter the store
        </button>
      </div>
    </div>
  );
}

function Header({
  cartCount,
  drumsOn,
  menuOpen,
  onCart,
  onMenu,
  onToggleDrums
}: {
  cartCount: number;
  drumsOn: boolean;
  menuOpen: boolean;
  onCart: () => void;
  onMenu: () => void;
  onToggleDrums: () => void;
}) {
  return (
    <>
      <div className="top-strip">
        <span>Since 1993</span>
        <span>Serving the Bay Area & beyond</span>
        <span>Culture</span>
        <span>Community</span>
        <span>Commerce</span>
      </div>
      <header className="site-header">
        <a className="brand" href="/" aria-label="Pan African City Alive home">
          <LogoMark />
          <span>
            Pan African
            <strong>City Alive</strong>
          </span>
        </a>
        <nav className="site-nav" aria-label="Primary navigation">
          {navItems.map(([label, href]) => (
            <a key={label} href={href}>{label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <button className="icon-action text-action" type="button" onClick={onToggleDrums} aria-label={drumsOn ? "Turn drum ambience off" : "Turn drum ambience on"}>
            {drumsOn ? <Volume2 aria-hidden="true" size={18} /> : <VolumeX aria-hidden="true" size={18} />}
            <span>{drumsOn ? "Drums on" : "Drums off"}</span>
          </button>
          <button className="icon-action cart-action" type="button" onClick={onCart} aria-label={`Open bag with ${cartCount} items`}>
            <ShoppingBag aria-hidden="true" size={20} />
            <span>{cartCount}</span>
          </button>
          <button className="icon-action menu-action" type="button" onClick={onMenu} aria-label={menuOpen ? "Close navigation" : "Open navigation"}>
            {menuOpen ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
          </button>
        </div>
      </header>
    </>
  );
}

function MobileNav({ onClose }: { onClose: () => void }) {
  return (
    <nav className="mobile-nav" aria-label="Mobile navigation">
      {navItems.map(([label, href]) => (
        <a key={label} href={href} onClick={onClose}>{label}</a>
      ))}
    </nav>
  );
}

function LogoMark() {
  return (
    <img className="logo-mark" src="/images/brand/paca-emblem.png" alt="Pan African City Alive emblem" />
  );
}

function Hero({ onShop }: { onShop: () => void }) {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <h1>
          <span>Pan African</span>
          <span>City Alive</span>
        </h1>
        <p className="hero-tagline">Culture. Community. Commerce.</p>
        <p className="hero-text">
          A Black-owned African cultural retail store and community gathering place in East Palo Alto, led by Mama Keisha and rooted in goods, story, and connection.
        </p>
        <div className="hero-actions">
          <button className="button primary" type="button" onClick={onShop}>
            <ShoppingBag aria-hidden="true" size={19} />
            Shop the store
          </button>
          <a className="button secondary" href="#story">
            <User aria-hidden="true" size={19} />
            Meet Mama Keisha
          </a>
        </div>
        <div className="fact-row" aria-label="Store facts">
          <span><CalendarDays aria-hidden="true" size={18} /> Founded 1993</span>
          <span><User aria-hidden="true" size={18} /> Mama Keisha</span>
          <span><MapPin aria-hidden="true" size={18} /> 1848 Bay Road</span>
        </div>
      </div>
      <div className="hero-media">
        <div className="hero-mask-stage">
          <img src={image("hero-cream-mask-cutout.png")} alt="African mask from Pan African City Alive displayed inside a bright cultural store" />
        </div>
        <div className="launch-panel">
          <div className="launch-brand">
            <LogoMark />
            <span>Mama Keisha:</span>
          </div>
          <strong>Bring the store online</strong>
          <span>Browse the shelves, build a bag, ask about pickup, and keep the connection with the room.</span>
          
          <small>Live payments will connect through Shopify when the catalog is ready.</small>
        </div>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section className="story-section" id="story">
      <div className="story-photo">
        <img loading="lazy" decoding="async" src={image("mama-keisha-preview.jpg")} alt="Mama Keisha smiling inside Pan African City Alive" />
      </div>
      <div className="story-copy">
        <p className="section-kicker">Our story. Our legacy. Our future.</p>
        <h2>Mama Keisha keeps the room alive.</h2>
        <p>
          Pan African City Alive has been part of the Bay Area cultural retail landscape since 1993. Mama Keisha has kept the store rooted in African goods, cultural education, and storytelling.
        </p>
        <p>
          The store is dense with color and objects — masks, textiles, jewelry, and carvings — organized so visitors can browse, ask questions, and find meaningful pieces to take home.
        </p>
        <a className="button outline" href="#visit">
          Plan your visit
          <ArrowRight aria-hidden="true" size={18} />
        </a>
      </div>
      <div className="value-strip" aria-label="Brand values">
        <article>
          <BookOpen aria-hidden="true" />
          <strong>Heritage</strong>
          <span>Rooted in African traditions and ancestral wisdom.</span>
        </article>
        <article>
          <Heart aria-hidden="true" />
          <strong>Community</strong>
          <span>A gathering place for learning and healing.</span>
        </article>
        <article>
          <Sparkles aria-hidden="true" />
          <strong>Empowerment</strong>
          <span>Supporting Black business and creative expression.</span>
        </article>
        <article>
          <PackageOpen aria-hidden="true" />
          <strong>Legacy</strong>
          <span>Building a lasting impact for future generations.</span>
        </article>
      </div>
    </section>
  );
}

function Bio() {
  const sourceLinks = [
    ["Renaissance Entrepreneurship Center", "https://rencenter.org/success-stories/pan-africa-city-alive/"],
    ["PGHS Alumni Association obituary", "https://www.pghsaa.org/newsletters/PGHSAA-Fall-2023-KOII-Sm.pdf"],
    ["Ravenswood High School Alumni honorees", "https://www.ravenswoodhsaainc.org/honorees"],
    ["Museum of the African Diaspora event listing", "https://www.moadsf.org/event/free-community-event-east-palo-altos-black-diaspora-collective-memory-and-freedom-dreams"]
  ] as const;

  return (
    <section className="bio-section" id="bio">
      <div className="bio-layout">
        <div className="bio-copy">
          <p className="section-kicker">Founders' bio</p>
          <h2>Mama Keisha Evans and Alonzo "Pete" Evans built a living cultural home.</h2>
          <p>
            Public profiles identify Keisha Evans as the owner of Pan African City Alive, a retail business rooted in authentic African goods since 1993. Community listings also recognize her as Mama Keisha Evans, a beloved East Palo Alto community elder and cultural store owner.
          </p>
          <p>
            Her late husband, Alonzo "Pete" Evans, was a civic leader who served East Palo Alto through parks, sanitation, and city government, including two terms on the City Council and time as Vice Mayor.
          </p>
          <p>
            Pete and Keisha met while both were serving on the Ravenswood Park and Recreation Board of Trustees. They continued their civic work together and opened Pan African City Alive in 1993, creating a Bay Area destination for products from Africa and the Diaspora.
          </p>
        </div>

        <div className="bio-portrait-stack" aria-label="Founder and store imagery">
          <img loading="lazy" decoding="async" src={clientImage("real-keisha-wall.jpg")} alt="Mama Keisha standing in front of a wall of African masks and art" />
          <img loading="lazy" decoding="async" src={clientImage("real-front-mask-sign.jpg")} alt="Pan African City Alive storefront display with masks and signs" />
        </div>
      </div>

      <div className="bio-card-grid" aria-label="Founder legacy highlights">
        <article className="bio-card">
          <User aria-hidden="true" />
          <span>Mama Keisha Evans</span>
          <p>Owner, maker, storyteller, and cultural host whose shop centers clothing, masks, carvings, black soap, shea butter, indigenous fabrics, mudcloth textiles, and garments.</p>
        </article>
        <article className="bio-card">
          <Heart aria-hidden="true" />
          <span>Alonzo "Pete" Evans</span>
          <p>Civic leader, husband, and co-founder remembered for public service in East Palo Alto and for helping build Pan African City Alive into a place for young and old.</p>
        </article>
        <article className="bio-card">
          <BookOpen aria-hidden="true" />
          <span>The store they started</span>
          <p>Opened in 1993 as an African retail shop and grew into a cultural gathering point for goods, memory, learning, and community connection.</p>
        </article>
      </div>

      <div className="bio-source-list">
        <strong>Public sources used for this bio</strong>
        <div>
          {sourceLinks.map(([label, href]) => (
            <a key={href} href={href} target="_blank" rel="noreferrer">
              {label}
              <ExternalLink aria-hidden="true" size={15} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Collections({ activeCategory, onSelect }: { activeCategory: CategoryFilter; onSelect: (category: CategoryFilter) => void }) {
  return (
    <section className="collections-section" aria-label="Shop collections">
      <div className="section-head inline">
        <div>
          <p className="section-kicker">Shop our collections</p>
          <h2>Browse the store by room, shelf, and story.</h2>
        </div>
        <a href="#shop">View all products <ArrowRight aria-hidden="true" size={18} /></a>
      </div>
      <div className="collection-rail">
        {collections.map((collection) => (
          <button
            key={collection.title}
            className={`collection-card ${activeCategory === collection.title ? "is-active" : ""}`}
            type="button"
            onClick={() => onSelect(collection.title)}
          >
            <img loading="lazy" decoding="async" src={collection.image} alt="" />
            <span>{collection.title}</span>
            <small>{collection.description}</small>
          </button>
        ))}
      </div>
    </section>
  );
}

function Shop({
  activeCategory,
  products,
  searchTerm,
  onAdd,
  onCategory,
  onSearch,
  onSelect
}: {
  activeCategory: CategoryFilter;
  products: Product[];
  searchTerm: string;
  onAdd: (product: Product) => void;
  onCategory: (category: CategoryFilter) => void;
  onSearch: (value: string) => void;
  onSelect: (product: Product) => void;
}) {
  return (
    <section className="shop-section" id="shop">
      <div className="section-head">
        <p className="section-kicker">The store</p>
        <h2>Browse the shelves and build your bag.</h2>
        <p>Add what you want, then send the store a request. Live payments will connect through Shopify once the final catalog is ready.</p>
      </div>
      <div className="shop-controls">
        <label className="search-box">
          <Search aria-hidden="true" size={18} />
          <input value={searchTerm} onChange={(event) => onSearch(event.target.value)} placeholder="Search masks, oils, books..." />
        </label>
        <div className="filter-row" aria-label="Product filters">
          <Filter aria-hidden="true" size={18} />
          {categories.map((category) => (
            <button
              key={category}
              className={activeCategory === category ? "is-active" : ""}
              type="button"
              onClick={() => onCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
      <div className="product-grid">
        {products.map((product) => (
          <article className="product-card" key={product.id}>
            <button className="product-image" type="button" onClick={() => onSelect(product)}>
              <img loading="lazy" decoding="async" src={product.image} alt={product.name} />
              <span>{product.badge}</span>
            </button>
            <div className="product-info">
              <small>{product.category}</small>
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <div className="product-footer">
                <strong>{product.priceLabel}</strong>
                <button className="button mini" type="button" onClick={() => onAdd(product)}>
                  <ShoppingBag aria-hidden="true" size={16} />
                  Add
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Events({ onRsvp }: { onRsvp: (program: Program) => void }) {
  return (
    <section className="events-section" id="events">
      <div className="section-head inline">
        <div>
          <p className="section-kicker">Events & community experiences</p>
          <h2>Programming that turns retail into gathering.</h2>
        </div>
        <p>Dates can change, so event requests go straight through inquiry until Mama Keisha confirms the next gathering.</p>
      </div>
      <div className="events-grid">
        {programs.map((program) => (
          <article className="event-card" key={program.id}>
            <img loading="lazy" decoding="async" src={program.image} alt="" />
            <div>
              <span>{program.dateLabel}</span>
              <h3>{program.title}</h3>
              <p>{program.description}</p>
              <small>{program.timeLabel} · {program.location}</small>
              <button className="button event-button" type="button" onClick={() => onRsvp(program)}>
                <CalendarDays aria-hidden="true" size={17} />
                Request a seat
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Gallery() {
  const gallery = [
    [image("hero-store-mask.png"), "The bright shop direction with mask centerpiece and kente side rails"],
    [image("mama-keisha-preview.jpg"), "Mama Keisha portrait for the founder story"],
    [clientImage("real-keisha-wall.jpg"), "Founder wall photo for Mama Keisha"],
    [clientImage("real-mask-wall-wide.jpg"), "Mask wall photo showing the room's object density"],
    [clientImage("real-front-mask-sign.jpg"), "Front display photo with Pan African City Alive store information"],
    [clientImage("real-jewelry-case.jpg"), "Jewelry case photo for the shop"],
    [clientImage("real-beaded-mask.jpg"), "Beaded mask and textile display"],
    [image("event-drumming-generated.jpg"), "Drumming event image"],
    [image("event-storytelling-generated.jpg"), "Storytelling event image"],
    [clientImage("real-bronze-leopards.jpg"), "Bronze leopard sculptures"],
    [clientImage("real-egyptian-panel.jpg"), "Egyptian art panel"],
    [clientImage("real-doll-basket.jpg"), "Basket of handmade dolls"],
    [image("shop-shelf-oils.png"), "Warm retail shelf with oils, baskets, and mask detail"],
    [clientImage("real-cream-mask.jpg"), "Cream mask closeup"]
  ] as const;

  return (
    <section className="gallery-section" id="gallery">
      <div className="section-head">
        <p className="section-kicker">Art gallery</p>
        <h2>Step inside the store.</h2>
        <p>Photos from the Bay Road store: masks, textiles, jewelry, and the shelves that make the room.</p>
      </div>
      <div className="gallery-grid">
        {gallery.map(([src, alt], index) => (
          <img loading="lazy" decoding="async" key={src} className={index === 0 ? "wide" : ""} src={src} alt={alt} />
        ))}
      </div>
    </section>
  );
}

function Visit({ onContact }: { onContact: (event: FormEvent<HTMLFormElement>) => void }) {
  return (
    <section className="visit-section" id="visit">
      <div className="visit-copy">
        <p className="section-kicker">Come visit us</p>
        <h2>Experience the culture in person.</h2>
        <p>Come to 1848 Bay Road in East Palo Alto. Hours can vary, so call before you visit.</p>
      </div>
      <div className="visit-card">
        <a href="https://www.google.com/maps/search/?api=1&query=1848%20Bay%20Road%2C%20East%20Palo%20Alto%2C%20CA%2094303" target="_blank" rel="noreferrer">
          <MapPin aria-hidden="true" />
          1848 Bay Road, East Palo Alto, CA 94303
        </a>
        <a href="tel:+16506305274">
          <Phone aria-hidden="true" />
          {storePhone}
        </a>
        <a href="mailto:panafricancity@gmail.com">
          <Mail aria-hidden="true" />
          {storeEmail}
        </a>
        <a href="https://www.panafricancityalive.com/" target="_blank" rel="noreferrer">
          <ExternalLink aria-hidden="true" />
          Current website
        </a>
      </div>
      <form className="contact-form" onSubmit={onContact}>
        <h3>Ask about a visit, event, or item</h3>
        <label>
          Name
          <input name="name" required placeholder="Your name" />
        </label>
        <label>
          Email
          <input name="email" required type="email" placeholder="you@example.com" />
        </label>
        <label>
          Message
          <textarea name="message" rows={4} placeholder="Tell Mama Keisha what you are looking for..." />
        </label>
        <button className="button primary" type="submit">
          <Send aria-hidden="true" size={17} />
          Send inquiry
        </button>
      </form>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <LogoMark />
        <div>
          <strong>Pan African City Alive</strong>
          <span>Culture is our foundation. Community is our purpose. Legacy is our promise.</span>
        </div>
      </div>
      <div className="footer-links">
        {navItems.map(([label, href]) => (
          <a key={label} href={href}>{label}</a>
        ))}
      </div>
      <form className="newsletter" onSubmit={(event) => event.preventDefault()}>
        <label htmlFor="newsletter-email">Stay connected</label>
        <div>
          <input id="newsletter-email" type="email" placeholder="Email address" />
          <button type="submit">Subscribe</button>
        </div>
        <small>Live checkout will connect through Shopify when the final product catalog is ready.</small>
      </form>
    </footer>
  );
}

function ProductModal({ product, onAdd, onClose }: { product: Product; onAdd: (product: Product) => void; onClose: () => void }) {
  return (
    <div className="modal-backdrop" role="presentation">
      <article className="product-modal" role="dialog" aria-modal="true" aria-label={product.name}>
        <button className="close-button" type="button" onClick={onClose} aria-label="Close product details">
          <X aria-hidden="true" />
        </button>
        <img loading="lazy" decoding="async" src={product.image} alt={product.name} />
        <div>
          <small>{product.category} · {product.badge}</small>
          <h2>{product.name}</h2>
          <p>{product.description}</p>
          <p>{product.detail}</p>
          <strong>{product.priceLabel}</strong>
          <button className="button primary" type="button" onClick={() => onAdd(product)}>
            <ShoppingBag aria-hidden="true" size={18} />
            Add to bag
          </button>
        </div>
      </article>
    </div>
  );
}

function CartDrawer({
  checkoutDone,
  items,
  onCheckout,
  onClose,
  onQuantity
}: {
  checkoutDone: boolean;
  items: { product: Product; quantity: number }[];
  onCheckout: (event: FormEvent<HTMLFormElement>) => void;
  onClose: () => void;
  onQuantity: (productId: string, quantity: number) => void;
}) {
  return (
    <aside className="cart-drawer" aria-label="Shopping bag">
      <div className="drawer-head">
        <div>
          <span>Shopping bag</span>
          <h2>Your order</h2>
        </div>
        <button className="close-button" type="button" onClick={onClose} aria-label="Close bag">
          <X aria-hidden="true" />
        </button>
      </div>
      {items.length ? (
        <>
          <div className="cart-items">
            {items.map(({ product, quantity }) => (
              <article className="cart-item" key={product.id}>
                <img loading="lazy" decoding="async" src={product.image} alt="" />
                <div>
                  <strong>{product.name}</strong>
                  <span>{product.priceLabel}</span>
                  <div className="quantity-row">
                    <button type="button" onClick={() => onQuantity(product.id, quantity - 1)} aria-label={`Decrease ${product.name}`}>
                      <Minus aria-hidden="true" size={14} />
                    </button>
                    <span>{quantity}</span>
                    <button type="button" onClick={() => onQuantity(product.id, quantity + 1)} aria-label={`Increase ${product.name}`}>
                      <Plus aria-hidden="true" size={14} />
                    </button>
                    <button type="button" onClick={() => onQuantity(product.id, 0)} aria-label={`Remove ${product.name}`}>
                      <Trash2 aria-hidden="true" size={14} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="cart-total">
            <span>Total</span>
            <strong>Confirmed by store</strong>
          </div>
          <form className="checkout-form" onSubmit={onCheckout}>
            <h3>Request pickup or invoice</h3>
            <label>
              Name
              <input name="name" required placeholder="Your name" />
            </label>
            <label>
              Email
              <input name="email" required type="email" placeholder="you@example.com" />
            </label>
            <label>
              Pickup date
              <input name="pickupDate" type="date" />
            </label>
            <label>
              Notes
              <textarea name="notes" rows={3} placeholder="Ask about sizes, origin, availability..." />
            </label>
            <button className="button primary" type="submit">
              <Send aria-hidden="true" size={18} />
              Send order request
            </button>
            {checkoutDone && (
              <p className="success-message">
                <Check aria-hidden="true" size={18} />
                Your request is ready for the store to confirm. Shopify checkout can replace this step later.
              </p>
            )}
          </form>
        </>
      ) : (
        <div className="empty-state">
          <ShoppingBag aria-hidden="true" size={44} />
          <h3>Your bag is ready.</h3>
          <p>Add a product from the store to start your order request.</p>
        </div>
      )}
    </aside>
  );
}

function RsvpModal({ done, program, onClose, onSubmit }: { done: boolean; program: Program; onClose: () => void; onSubmit: (event: FormEvent<HTMLFormElement>) => void }) {
  return (
    <div className="modal-backdrop" role="presentation">
      <article className="rsvp-modal" role="dialog" aria-modal="true" aria-label={`Request a seat for ${program.title}`}>
        <button className="close-button" type="button" onClick={onClose} aria-label="Close RSVP">
          <X aria-hidden="true" />
        </button>
        <img loading="lazy" decoding="async" src={program.image} alt="" />
        <form onSubmit={onSubmit}>
          <small>{program.dateLabel} · {program.timeLabel}</small>
          <h2>{program.title}</h2>
          <p>{program.description}</p>
          <label>
            Name
            <input required placeholder="Your name" />
          </label>
          <label>
            Email
            <input required type="email" placeholder="you@example.com" />
          </label>
          <label>
            Guests
            <input min="1" type="number" defaultValue="1" />
          </label>
          <button className="button primary" type="submit">
            <CalendarDays aria-hidden="true" size={18} />
            Request RSVP
          </button>
          {done && (
            <p className="success-message">
              <Check aria-hidden="true" size={18} />
              Request received here. Mama Keisha can confirm the date before anything is booked.
            </p>
          )}
        </form>
      </article>
    </div>
  );
}

export default App;

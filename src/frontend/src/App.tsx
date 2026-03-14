import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronDown, Clock, Mail, MapPin, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

// ─── Data ────────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Forts & Palaces", href: "#forts" },
  { label: "Temples", href: "#temples" },
  { label: "Museums", href: "#museums" },
  { label: "Markets", href: "#markets" },
  { label: "Nature & Parks", href: "#nature" },
  { label: "Contact", href: "#contact" },
];

const FORTS = [
  {
    name: "Amber Fort",
    image: "/assets/generated/amber-fort.dim_800x600.jpg",
    description:
      "A magnificent hilltop fort built in red sandstone and marble, blending Hindu and Mughal architecture.",
    tips: "Open 8am–5:30pm. Elephant rides available. Book light & sound show in advance.",
  },
  {
    name: "Jaigarh Fort",
    image: "/assets/generated/jaigarh-fort.dim_800x600.jpg",
    description:
      "Home to the world's largest cannon on wheels, Jaivana. Offers panoramic views of Amber Fort.",
    tips: "Open 9am–4:30pm. Combined ticket with Amber Fort available.",
  },
  {
    name: "Nahargarh Fort",
    image: "/assets/generated/nahargarh-fort.dim_800x600.jpg",
    description:
      "Perched on the Aravalli hills, Nahargarh offers stunning sunset views over Jaipur city.",
    tips: "Open 10am–5:30pm. Best visited at sunset. Wax museum inside.",
  },
  {
    name: "City Palace, Jaipur",
    image: "/assets/generated/city-palace.dim_800x600.jpg",
    description:
      "A grand royal complex with museums, courtyards and the iconic Mubarak Mahal.",
    tips: "Open 9:30am–5pm. Museum ticket required for inner areas.",
  },
  {
    name: "Hawa Mahal",
    image: "/assets/generated/hawa-mahal.dim_800x600.jpg",
    description:
      "The iconic 'Palace of Winds' with 953 small windows, built for royal ladies to observe street life.",
    tips: "Best photographed from outside at sunrise. Open 9am–4:30pm.",
  },
  {
    name: "Jal Mahal",
    image: "/assets/generated/jal-mahal.dim_800x600.jpg",
    description:
      "The 'Water Palace' appears to float on Man Sagar Lake. Stunning at sunset.",
    tips: "Palace interior not open to public. Visit the lakeside promenade.",
  },
  {
    name: "Sisodia Rani Garden",
    image: "/assets/generated/sisodia-garden.dim_800x600.jpg",
    description:
      "A terraced Mughal garden built for Queen Sisodia with fountains, murals and lush greenery.",
    tips: "Open 8am–6pm. Perfect for morning walks.",
  },
  {
    name: "Vidyadhar Garden",
    image: "/assets/generated/sisodia-garden.dim_800x600.jpg",
    description:
      "A tranquil Mughal-style garden designed by city architect Vidyadhar Bhattacharya.",
    tips: "Open 8am–6pm. Less crowded, ideal for peaceful walks.",
  },
  {
    name: "Kanak Vrindavan Garden",
    image: "/assets/generated/central-park-jaipur.dim_800x600.jpg",
    description:
      "A beautiful garden with a temple complex at the foothills of Nahargarh.",
    tips: "Open 8am–7pm. Entry is free. Great for families.",
  },
];

const TEMPLES = [
  {
    name: "Birla Mandir",
    image: "/assets/generated/birla-mandir.dim_800x600.jpg",
    description:
      "A stunning white marble temple dedicated to Lord Vishnu and Goddess Lakshmi, glowing beautifully at night.",
  },
  {
    name: "Govind Dev Ji Temple",
    image: "/assets/generated/govind-dev-ji.dim_800x600.jpg",
    description:
      "One of the most revered Krishna temples in India, located within the City Palace complex.",
  },
  {
    name: "Galtaji Temple",
    image: "/assets/generated/galtaji-temple.dim_800x600.jpg",
    description:
      "An ancient Hindu pilgrimage site with natural springs and temples carved into the Aravalli Hills. Known as the Monkey Temple.",
  },
  {
    name: "Moti Dungri Ganesh Temple",
    image: "/assets/generated/birla-mandir.dim_800x600.jpg",
    description:
      "Perched on a small hill, this Ganesh temple is immensely popular, especially on Wednesdays.",
  },
  {
    name: "Garh Ganesh Temple",
    image: "/assets/generated/galtaji-temple.dim_800x600.jpg",
    description:
      "Located atop a hill near Nahargarh, this ancient Ganesh temple offers panoramic city views.",
  },
  {
    name: "Akshardham Temple",
    image: "/assets/generated/birla-mandir.dim_800x600.jpg",
    description:
      "A modern grand temple showcasing intricate craftsmanship and spiritual exhibitions.",
  },
  {
    name: "Khole Ke Hanuman Ji Temple",
    image: "/assets/generated/govind-dev-ji.dim_800x600.jpg",
    description:
      "A popular Hanuman temple nestled in a natural gorge, attracting thousands of devotees daily.",
  },
  {
    name: "Tarkeshwar Mahadev Temple",
    image: "/assets/generated/galtaji-temple.dim_800x600.jpg",
    description:
      "An ancient Shiva temple surrounded by natural beauty on the outskirts of Jaipur.",
  },
];

const MUSEUMS = [
  {
    name: "Jantar Mantar",
    image: "/assets/generated/jantar-mantar.dim_800x600.jpg",
    description:
      "A UNESCO World Heritage Site featuring 19 astronomical instruments built in the 18th century by Maharaja Jai Singh II.",
  },
  {
    name: "Albert Hall Museum",
    image: "/assets/generated/albert-hall.dim_800x600.jpg",
    description:
      "Rajasthan's oldest museum housed in a stunning Indo-Saracenic building, displaying artifacts, carpets, and Egyptian mummies.",
  },
  {
    name: "Anokhi Museum of Hand Printing",
    image: "/assets/generated/bazaar-market.dim_800x600.jpg",
    description:
      "Dedicated to Rajasthan's block printing heritage, showcasing the art of hand printing on textiles.",
  },
  {
    name: "Amrapali Museum",
    image: "/assets/generated/johari-bazaar.dim_800x600.jpg",
    description:
      "A private museum with a stunning collection of tribal and royal jewelry spanning 2,500 years of Indian history.",
  },
  {
    name: "Jaipur Wax Museum",
    image: "/assets/generated/nahargarh-fort.dim_800x600.jpg",
    description:
      "Located inside Nahargarh Fort, featuring lifelike wax figures of historical and Bollywood personalities.",
  },
];

const MARKETS = [
  {
    name: "Johari Bazaar",
    image: "/assets/generated/johari-bazaar.dim_800x600.jpg",
    description:
      "The jewellery hub of Jaipur, famous for Kundan, Meenakari, and Polki jewelry. A must-visit for gemstone lovers.",
  },
  {
    name: "Bapu Bazaar",
    image: "/assets/generated/bazaar-market.dim_800x600.jpg",
    description:
      "A lively market known for Rajasthani textiles, juttis (traditional footwear), and perfumes.",
  },
  {
    name: "Tripolia Bazaar",
    image: "/assets/generated/bazaar-market.dim_800x600.jpg",
    description:
      "Famous for lac bangles, traditional utensils, and handcrafted home decor items.",
  },
  {
    name: "Chandpole Bazaar",
    image: "/assets/generated/johari-bazaar.dim_800x600.jpg",
    description:
      "Best known for marble handicrafts, blue pottery, and traditional Rajasthani artwork.",
  },
  {
    name: "Nehru Bazaar",
    image: "/assets/generated/bazaar-market.dim_800x600.jpg",
    description:
      "A popular street market offering colorful fabrics, juttis, and affordable souvenirs.",
  },
  {
    name: "MI Road",
    image: "/assets/generated/johari-bazaar.dim_800x600.jpg",
    description:
      "Jaipur's main commercial street with a mix of local shops, famous eateries, and modern stores.",
  },
];

const NATURE = [
  {
    name: "Central Park, Jaipur",
    image: "/assets/generated/central-park-jaipur.dim_800x600.jpg",
    description:
      "One of India's largest urban parks featuring a 206-ft flagpole, jogging tracks, and lush greenery.",
  },
  {
    name: "Ram Niwas Garden",
    image: "/assets/generated/sisodia-garden.dim_800x600.jpg",
    description:
      "A historic public garden housing the Albert Hall Museum, zoo, and beautiful botanical sections.",
  },
  {
    name: "Smriti Van",
    image: "/assets/generated/central-park-jaipur.dim_800x600.jpg",
    description:
      "A memorial forest and ecological park on the outskirts of Jaipur, perfect for nature walks.",
  },
  {
    name: "Jawahar Circle Garden",
    image: "/assets/generated/sisodia-garden.dim_800x600.jpg",
    description:
      "Asia's largest circular park, beautifully landscaped with a musical fountain show in the evenings.",
  },
];

// ─── Components ──────────────────────────────────────────────────────────────

function OrnamentalDivider() {
  return (
    <div className="flex items-center justify-center gap-3 my-4">
      <svg
        width="60"
        height="12"
        viewBox="0 0 60 12"
        fill="none"
        aria-hidden="true"
      >
        <line
          x1="0"
          y1="6"
          x2="22"
          y2="6"
          stroke="oklch(0.68 0.14 75)"
          strokeWidth="1.5"
        />
        <path d="M28 2 L32 6 L28 10" fill="oklch(0.68 0.14 75)" />
        <path d="M32 2 L36 6 L32 10" fill="oklch(0.60 0.16 38)" opacity="0.7" />
        <line
          x1="38"
          y1="6"
          x2="60"
          y2="6"
          stroke="oklch(0.68 0.14 75)"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  light?: boolean;
}

function SectionHeading({ title, subtitle, light }: SectionHeadingProps) {
  return (
    <div className="text-center mb-12">
      <h2
        className={`font-display text-4xl md:text-5xl font-bold mb-2 ${
          light ? "text-amber-50" : "text-foreground"
        }`}
      >
        {title}
      </h2>
      <OrnamentalDivider />
      {subtitle && (
        <p
          className={`mt-3 text-lg max-w-2xl mx-auto ${
            light ? "text-amber-100/80" : "text-muted-foreground"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

interface PlaceCardProps {
  name: string;
  image: string;
  description: string;
  tips?: string;
  index: number;
}

function PlaceCard({ name, image, description, tips, index }: PlaceCardProps) {
  return (
    <article
      data-ocid={`place.item.${index}`}
      className="group bg-card rounded-xl overflow-hidden card-warm-shadow hover:card-warm-shadow-hover transition-all duration-300 hover:-translate-y-1 flex flex-col"
    >
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-display text-xl font-semibold text-foreground mb-2">
          {name}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed flex-1">
          {description}
        </p>
        {tips && (
          <div className="mt-4 flex gap-2 items-start rounded-lg bg-secondary/60 px-3 py-2.5">
            <Clock className="h-4 w-4 shrink-0 mt-0.5 terracotta-text" />
            <p className="text-xs text-secondary-foreground leading-relaxed">
              {tips}
            </p>
          </div>
        )}
      </div>
    </article>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      const offset = navRef.current?.offsetHeight ?? 72;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* ── Navigation ── */}
      <header
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-card nav-shadow" : "bg-card/90 backdrop-blur-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-18">
            <a
              href="#home"
              data-ocid="nav.link"
              className="flex items-center gap-2 group"
            >
              <MapPin className="h-5 w-5 text-primary" />
              <span className="font-display text-xl font-bold text-foreground">
                Explore <span className="text-primary">Jaipur</span>
              </span>
            </a>

            <nav className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link, i) => (
                <a
                  key={link.href}
                  href={link.href}
                  data-ocid={`nav.link.${i + 1}`}
                  className="px-3 py-2 text-sm font-medium text-foreground/70 hover:text-primary transition-colors rounded-md hover:bg-secondary/60"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              data-ocid="nav.toggle"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="lg:hidden p-2 rounded-md text-foreground hover:bg-secondary/60 transition-colors"
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="lg:hidden bg-card border-t border-border px-4 pb-4 pt-2 space-y-1">
            {NAV_LINKS.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                data-ocid={`nav.mobile.link.${i + 1}`}
                onClick={() => setMenuOpen(false)}
                className="block px-3 py-2.5 text-sm font-medium text-foreground/80 hover:text-primary hover:bg-secondary/60 rounded-md transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* ── Hero ── */}
      <section
        id="home"
        className="relative w-full min-h-screen flex items-center justify-center overflow-hidden"
      >
        <img
          src="/assets/generated/jaipur-hero.dim_1600x900.jpg"
          alt="Jaipur cityscape"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="hero-overlay absolute inset-0" />

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto pt-20">
          <Badge className="mb-4 bg-primary/80 text-primary-foreground border-none text-xs tracking-widest uppercase">
            Rajasthan, India
          </Badge>
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-tight mb-3">
            Explore Jaipur
          </h1>
          <p className="font-display text-2xl sm:text-3xl md:text-4xl italic text-amber-200 mb-6">
            The Pink City of India
          </p>
          <p className="text-white/85 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-10">
            Welcome to Jaipur, the Pink City. Discover forts, palaces, temples,
            markets, and beautiful gardens. Plan your perfect holiday here.
          </p>
          <Button
            data-ocid="hero.primary_button"
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all"
            onClick={() => handleNavClick("#forts")}
          >
            Discover the City
            <ChevronDown className="ml-2 h-5 w-5" />
          </Button>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="h-7 w-7 text-white/60" />
        </div>
      </section>

      {/* ── Forts & Palaces ── */}
      <section id="forts" className="scroll-mt-nav py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title="Forts & Palaces"
            subtitle="Marvel at the timeless grandeur of Jaipur's royal fortresses and palatial residences."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FORTS.map((fort, i) => (
              <PlaceCard key={fort.name} {...fort} index={i + 1} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Temples ── */}
      <section id="temples" className="scroll-mt-nav py-20 px-4 section-tint">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title="Temples"
            subtitle="Immerse yourself in the divine spirituality of Jaipur's sacred temples and shrines."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TEMPLES.map((temple, i) => (
              <PlaceCard key={temple.name} {...temple} index={i + 1} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Museums ── */}
      <section id="museums" className="scroll-mt-nav py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title="Museums & Historical"
            subtitle="Step into history at Jaipur's world-class museums and UNESCO heritage sites."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {MUSEUMS.map((museum, i) => (
              <PlaceCard key={museum.name} {...museum} index={i + 1} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Markets ── */}
      <section id="markets" className="scroll-mt-nav py-20 px-4 section-tint">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title="Markets & Shopping"
            subtitle="Shop for royal treasures amid the buzzing lanes of Jaipur's legendary bazaars."
          />
          <div className="mb-10 rounded-xl bg-primary/10 border border-primary/20 px-6 py-4 flex gap-3 items-start max-w-3xl mx-auto">
            <span className="text-2xl mt-0.5" aria-hidden="true">
              🛍️
            </span>
            <p className="text-foreground font-medium leading-relaxed">
              Tourists can buy{" "}
              <span className="font-semibold terracotta-text">
                jewelry, handicrafts, textiles, and souvenirs
              </span>{" "}
              from these vibrant markets.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {MARKETS.map((market, i) => (
              <PlaceCard key={market.name} {...market} index={i + 1} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Nature & Parks ── */}
      <section id="nature" className="scroll-mt-nav py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title="Nature & Parks"
            subtitle="Find peace and greenery in Jaipur's beautiful gardens and urban parks."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {NATURE.map((park, i) => (
              <PlaceCard key={park.name} {...park} index={i + 1} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section
        id="contact"
        className="scroll-mt-nav py-20 px-4"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.35 0.10 38) 0%, oklch(0.28 0.12 35) 50%, oklch(0.22 0.08 40) 100%)",
        }}
      >
        <div className="max-w-2xl mx-auto text-center">
          <SectionHeading title="Contact for Travel Help" light />
          <p className="text-amber-100/80 text-base leading-relaxed mb-8">
            If you are planning a holiday in Jaipur and need travel guidance or
            suggestions, feel free to contact us.
          </p>
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8">
            <div className="flex flex-col items-center gap-4">
              <div className="h-14 w-14 rounded-full bg-primary/20 flex items-center justify-center">
                <Mail className="h-7 w-7 text-amber-200" />
              </div>
              <div>
                <p className="text-amber-100/70 text-sm mb-1">
                  Send us an email at
                </p>
                <a
                  data-ocid="contact.link"
                  href="mailto:deepakgurnani377@gmail.com"
                  className="font-display text-xl font-semibold text-amber-200 hover:text-white transition-colors underline-offset-4 hover:underline"
                >
                  deepakgurnani377@gmail.com
                </a>
              </div>
              <p className="text-amber-100/60 text-sm max-w-sm">
                We typically respond within 24 hours to help plan your Jaipur
                adventure.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-foreground text-background/80 py-8 px-4 text-center">
        <p className="font-display text-lg font-semibold text-amber-200 mb-1">
          Explore Jaipur
        </p>
        <p className="text-sm text-background/50 mb-3">
          The Pink City of India
        </p>
        <p className="text-xs text-background/40">
          &copy; {new Date().getFullYear()}. Built with ❤️ using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-amber-200 transition-colors underline underline-offset-2"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}

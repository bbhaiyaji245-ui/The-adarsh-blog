import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Menu, 
  Search, 
  User, 
  ArrowRight, 
  TrendingUp, 
  Mail, 
  Facebook, 
  Twitter, 
  Instagram, 
  ChevronRight,
  Clock,
  Share2,
  Bookmark
} from "lucide-react";

// --- Mock Data ---
const NAV_LINKS = ["Politics", "World", "Technology", "Culture", "Science", "Health", "Climate"];

const BREAKING_NEWS = [
  "Global Summit Reaches Landmark Climate Agreement in Paris",
  "New Breakthrough in Quantum Computing Announced by Research Team",
  "Archaeologists Discover Lost City in the Amazon Rainforest",
  "Central Bank Signals Potential Interest Rate Cut Next Month",
  "Major Tech Merger Faces Antitrust Scrutiny from Regulators"
];

const HERO_STORY = {
  category: "Politics",
  title: "The Shift: How Urban Migration is Redefining the Modern Electorate",
  excerpt: "In the rapidly evolving landscape of national politics, the movement of young professionals to mid-sized cities is creating new battlegrounds and challenging long-held assumptions about voter loyalty.",
  author: "Elena Vance",
  date: "Oct 12, 2026",
  image: "https://images.unsplash.com/photo-1444653302762-804430580995?auto=format&fit=crop&q=80&w=2000",
  readTime: "12 min read"
};

const TOP_STORIES = [
  {
    category: "Technology",
    title: "Silicon Valley's New Frontier: The Ethics of Generative AI in Public Spaces",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800"
  },
  {
    category: "Culture",
    title: "The Revival of Analog: Why Gen Z is Embracing Vinyl and Film Photography",
    image: "https://images.unsplash.com/photo-1514483127413-f72f273478c3?auto=format&fit=crop&q=80&w=800"
  },
  {
    category: "Science",
    title: "Deep Sea Exploration Reveals Species Previously Unknown to Science",
    image: "https://images.unsplash.com/photo-1551244072-5d12893278ab?auto=format&fit=crop&q=80&w=800"
  }
];

const LATEST_STORIES = [
  {
    category: "Health",
    title: "The Longevity Paradox: Why Living Longer Doesn't Always Mean Living Better",
    excerpt: "As medical science extends human lifespan, the focus shifts to healthspan and the quality of our later years.",
    author: "Dr. Julian Thorne",
    date: "2 hours ago",
    image: "https://images.unsplash.com/photo-1505751172107-573967a4f22a?auto=format&fit=crop&q=80&w=800"
  },
  {
    category: "Climate",
    title: "Arctic Ice Melt Reaches Record Lows, Prompting Urgent Action",
    excerpt: "New satellite data shows a dramatic acceleration in polar ice loss, with implications for global sea levels.",
    author: "Sarah Jenkins",
    date: "4 hours ago",
    image: "https://images.unsplash.com/photo-1473081556163-2a17de81fc97?auto=format&fit=crop&q=80&w=800"
  },
  {
    category: "World",
    title: "Rebuilding After Conflict: A Report from the Frontlines of Recovery",
    excerpt: "Communities are coming together to restore infrastructure and hope in the wake of recent regional instability.",
    author: "Marcus Aurelius",
    date: "6 hours ago",
    image: "https://images.unsplash.com/photo-1469474099711-4239078bb38f?auto=format&fit=crop&q=80&w=800"
  }
];

const OPINIONS = [
  {
    author: "David Brooks",
    title: "The Lost Art of Disagreement in a Digital Age",
    role: "Senior Columnist"
  },
  {
    author: "Zadie Smith",
    title: "On the Necessity of Boredom for Creative Minds",
    role: "Guest Contributor"
  },
  {
    author: "Ta-Nehisi Coates",
    title: "The Architecture of Inequality in Modern Cities",
    role: "Cultural Critic"
  }
];

const TRENDING = [
  "The future of remote work",
  "Sustainable fashion brands to watch",
  "How to build a resilient investment portfolio",
  "The best books of the year so far",
  "Understanding the global supply chain"
];

// --- Components ---

const SectionHeader = ({ title }: { title: string }) => (
  <div className="flex items-center gap-4 mb-8">
    <h2 className="text-2xl font-display font-bold uppercase tracking-widest text-accent shrink-0">{title}</h2>
    <div className="h-px bg-ink/10 w-full" />
  </div>
);

const SocialShare = ({ title, className = "" }: { title: string, className?: string }) => {
  const shareUrl = typeof window !== 'undefined' ? window.location.href : "";
  
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <button 
        onClick={(e) => {
          e.stopPropagation();
          window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(shareUrl)}`, '_blank');
        }}
        className="p-1.5 hover:text-accent transition-colors"
        title="Share on Twitter"
      >
        <Twitter size={14} />
      </button>
      <button 
        onClick={(e) => {
          e.stopPropagation();
          window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, '_blank');
        }}
        className="p-1.5 hover:text-accent transition-colors"
      >
        <Facebook size={14} />
      </button>
    </div>
  );
};

export default function App() {
  const [currentDate, setCurrentDate] = useState("");

  useEffect(() => {
    const options: Intl.DateTimeFormatOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    setCurrentDate(new Date().toLocaleDateString('en-US', options));
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      {/* --- Masthead --- */}
      <header className="border-b border-ink/10 bg-paper sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 md:py-6">
          <div className="flex justify-between items-center mb-6">
            <div className="hidden md:block text-xs font-sans uppercase tracking-[0.2em] font-medium text-ink/60">
              {currentDate}
            </div>
            
            <div className="flex flex-col items-center">
              <h1 className="text-4xl md:text-6xl font-display font-black tracking-tighter uppercase text-ink leading-none text-center">
                The Adarsh
              </h1>
              <p className="text-[10px] md:text-xs font-sans uppercase tracking-[0.4em] mt-2 font-bold text-accent">
                Broadsheet Editorial & Global News
              </p>
            </div>

            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-ink/5 rounded-full transition-colors">
                <Search size={20} />
              </button>
              <button className="p-2 hover:bg-ink/5 rounded-full transition-colors">
                <User size={20} />
              </button>
              <button className="md:hidden p-2 hover:bg-ink/5 rounded-full transition-colors">
                <Menu size={20} />
              </button>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex justify-center items-center gap-8 border-t border-ink/10 pt-4">
            {NAV_LINKS.map((link) => (
              <a 
                key={link} 
                href={`#${link.toLowerCase()}`}
                className="text-xs font-sans uppercase tracking-widest font-bold hover:text-accent transition-colors"
              >
                {link}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* --- Breaking News Ticker --- */}
      <div className="bg-ink text-paper py-2 overflow-hidden border-y border-ink/20">
        <div className="container mx-auto px-4 flex items-center">
          <div className="bg-accent text-[10px] font-sans font-black uppercase tracking-widest px-2 py-1 mr-4 shrink-0">
            Breaking
          </div>
          <div className="relative flex-1 overflow-hidden h-6">
            <div className="breaking-ticker flex items-center gap-12">
              {[...BREAKING_NEWS, ...BREAKING_NEWS].map((news, i) => (
                <span key={i} className="text-xs font-sans font-medium tracking-wide flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full" />
                  {news}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <main className="flex-grow container mx-auto px-4 py-8 md:py-12">
        {/* --- Hero Section --- */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          {/* Main Hero Story */}
          <div className="lg:col-span-8 group cursor-pointer">
            <div className="relative overflow-hidden mb-6 aspect-[16/9]">
              <img 
                src={HERO_STORY.image} 
                alt={HERO_STORY.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4">
                <span className="bg-accent text-paper text-[10px] font-sans font-black uppercase tracking-[0.2em] px-3 py-1.5">
                  {HERO_STORY.category}
                </span>
              </div>
            </div>
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-4 leading-[1.1] group-hover:text-accent transition-colors text-balance">
              {HERO_STORY.title}
            </h2>
            <p className="text-lg text-ink/70 mb-6 font-serif leading-relaxed max-w-2xl">
              {HERO_STORY.excerpt}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-4 py-6 border-y border-ink/10">
              <div className="flex items-center gap-4 text-xs font-sans font-bold uppercase tracking-widest text-ink/50">
                <span>By {HERO_STORY.author}</span>
                <span className="w-1 h-1 bg-ink/20 rounded-full" />
                <span>{HERO_STORY.date}</span>
                <span className="w-1 h-1 bg-ink/20 rounded-full" />
                <span>{HERO_STORY.readTime}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-[10px] font-sans font-black uppercase tracking-widest text-ink/30">Share Story</span>
                <SocialShare title={HERO_STORY.title} />
              </div>
            </div>
          </div>

          {/* Top Stories Sidebar */}
          <div className="lg:col-span-4 flex flex-col gap-8">
            <SectionHeader title="Top Stories" />
            <div className="flex flex-col gap-8">
              {TOP_STORIES.map((story, i) => (
                <div key={i} className="group flex gap-4 items-start cursor-pointer">
                  <div className="w-24 h-24 shrink-0 overflow-hidden">
                    <img 
                      src={story.image} 
                      alt={story.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex flex-col gap-1 flex-1">
                    <div className="flex justify-between items-start">
                      <span className="text-[10px] font-sans font-black uppercase tracking-widest text-accent">
                        {story.category}
                      </span>
                      <SocialShare title={story.title} className="text-ink/20" />
                    </div>
                    <h3 className="text-lg font-display font-bold leading-tight group-hover:text-accent transition-colors">
                      {story.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Ad Placeholder or Callout */}
            <div className="mt-auto bg-ink/5 p-8 border border-ink/10 flex flex-col items-center text-center">
              <span className="text-[10px] font-sans uppercase tracking-[0.3em] font-black text-ink/30 mb-4">Advertisement</span>
              <h4 className="text-xl font-display font-bold mb-2 italic">The Adarsh Premium</h4>
              <p className="text-sm mb-6 text-ink/60">Support independent journalism and unlock exclusive editorial content.</p>
              <button className="w-full py-3 bg-ink text-paper text-xs font-sans font-black uppercase tracking-widest hover:bg-accent transition-colors">
                Subscribe Now
              </button>
            </div>
          </div>
        </section>

        {/* --- Latest Stories Grid --- */}
        <section className="mb-20">
          <SectionHeader title="Latest Reports" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {LATEST_STORIES.map((story, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="aspect-[4/3] overflow-hidden mb-6">
                  <img 
                    src={story.image} 
                    alt={story.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="text-[10px] font-sans font-black uppercase tracking-widest text-accent mb-2 block">
                  {story.category}
                </span>
                <h3 className="text-2xl font-display font-bold mb-3 leading-tight group-hover:text-accent transition-colors">
                  {story.title}
                </h3>
                <p className="text-sm text-ink/70 mb-4 line-clamp-2">
                  {story.excerpt}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-ink/10">
                  <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-ink/40">
                    {story.date}
                  </span>
                  <div className="flex items-center gap-1">
                    <SocialShare title={story.title} className="text-ink/30" />
                    <div className="w-px h-4 bg-ink/10 mx-1" />
                    <button className="p-1.5 text-ink/30 hover:text-accent transition-colors">
                      <Bookmark size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* --- Opinion Strip --- */}
        <section className="full-bleed bg-ink text-paper py-20 -mx-4 px-4 md:-mx-[max(1rem,calc((100vw-1280px)/2))] md:px-[max(1rem,calc((100vw-1280px)/2))] mb-20">
          <div className="container mx-auto">
            <div className="flex items-center gap-4 mb-12">
              <h2 className="text-2xl font-display font-bold uppercase tracking-widest text-accent shrink-0">Opinion</h2>
              <div className="h-px bg-paper/10 w-full" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {OPINIONS.map((opinion, i) => (
                <div key={i} className="group cursor-pointer border-l border-paper/10 pl-8 hover:border-accent transition-colors">
                  <span className="text-xs font-sans font-bold uppercase tracking-widest text-accent mb-4 block">
                    {opinion.role}
                  </span>
                  <h3 className="text-3xl font-display font-bold mb-6 italic leading-tight group-hover:text-accent transition-colors">
                    "{opinion.title}"
                  </h3>
                  <p className="text-sm font-sans font-black uppercase tracking-widest text-paper/60">
                    — {opinion.author}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- Bottom Section: Newsletter & Trending --- */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Newsletter */}
          <div className="lg:col-span-8 bg-accent/5 p-12 border border-accent/10 flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-1">
              <SectionHeader title="The Daily Brief" />
              <p className="text-xl font-display italic mb-6">
                Get our top stories delivered to your inbox every morning.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <input 
                  type="email" 
                  placeholder="your@email.com"
                  className="flex-grow bg-paper border border-ink/10 px-6 py-4 text-sm font-sans focus:outline-none focus:border-accent"
                />
                <button className="bg-ink text-paper px-8 py-4 text-xs font-sans font-black uppercase tracking-widest hover:bg-accent transition-colors flex items-center justify-center gap-2">
                  Join <ArrowRight size={16} />
                </button>
              </div>
              <p className="text-[10px] text-ink/40 mt-4 font-sans uppercase tracking-widest">
                By subscribing, you agree to our Terms of Service and Privacy Policy.
              </p>
            </div>
            <div className="hidden md:block w-48 h-48 bg-accent/10 rounded-full flex items-center justify-center">
              <Mail size={64} className="text-accent" />
            </div>
          </div>

          {/* Trending Sidebar */}
          <div className="lg:col-span-4">
            <SectionHeader title="Trending" />
            <div className="flex flex-col gap-6">
              {TRENDING.map((item, i) => (
                <div key={i} className="group flex gap-6 items-start cursor-pointer">
                  <span className="text-4xl font-display font-black text-ink/10 group-hover:text-accent/20 transition-colors">
                    0{i + 1}
                  </span>
                  <h4 className="text-lg font-display font-bold leading-tight group-hover:text-accent transition-colors pt-2">
                    {item}
                  </h4>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* --- Footer --- */}
      <footer className="bg-ink text-paper pt-20 pb-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20 border-b border-paper/10 pb-12">
            <div className="md:col-span-1">
              <h2 className="text-3xl font-display font-black tracking-tighter uppercase mb-6">The Adarsh</h2>
              <p className="text-sm text-paper/60 font-serif leading-relaxed mb-8">
                Independent journalism for a complex world. Founded 1924, reimagined for 2026.
              </p>
              <div className="flex gap-4">
                <a href="#" className="p-2 bg-paper/5 hover:bg-accent transition-colors rounded-full"><Facebook size={18} /></a>
                <a href="#" className="p-2 bg-paper/5 hover:bg-accent transition-colors rounded-full"><Twitter size={18} /></a>
                <a href="#" className="p-2 bg-paper/5 hover:bg-accent transition-colors rounded-full"><Instagram size={18} /></a>
              </div>
            </div>
            
            <div>
              <h4 className="text-xs font-sans font-black uppercase tracking-widest text-accent mb-6">Sections</h4>
              <ul className="flex flex-col gap-4 text-sm font-sans font-medium text-paper/60">
                {NAV_LINKS.slice(0, 4).map(link => <li key={link}><a href="#" className="hover:text-paper transition-colors">{link}</a></li>)}
              </ul>
            </div>
            
            <div>
              <h4 className="text-xs font-sans font-black uppercase tracking-widest text-accent mb-6">About</h4>
              <ul className="flex flex-col gap-4 text-sm font-sans font-medium text-paper/60">
                <li><a href="#" className="hover:text-paper transition-colors">Our History</a></li>
                <li><a href="#" className="hover:text-paper transition-colors">Editorial Board</a></li>
                <li><a href="#" className="hover:text-paper transition-colors">Ethics Policy</a></li>
                <li><a href="#" className="hover:text-paper transition-colors">Careers</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-xs font-sans font-black uppercase tracking-widest text-accent mb-6">Support</h4>
              <ul className="flex flex-col gap-4 text-sm font-sans font-medium text-paper/60">
                <li><a href="#" className="hover:text-paper transition-colors">Subscriptions</a></li>
                <li><a href="#" className="hover:text-paper transition-colors">Gift Cards</a></li>
                <li><a href="#" className="hover:text-paper transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-paper transition-colors">Contact Us</a></li>
              </ul>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-paper/30">
            <p>© 2026 The Adarsh Publishing Group. All Rights Reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-paper transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-paper transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-paper transition-colors">Cookie Settings</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

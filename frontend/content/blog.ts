export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: string;
  author: string;
  authorRole: string;
  date: string;
  readTime: string;
  featured: boolean;
  tags: string[];
}

export const blogCategories = [
  "All",
  "Wedding Planning",
  "Destinations",
  "Décor & Design",
  "Real Weddings",
  "Tips & Advice",
  "Trends",
];

export const blogPosts: BlogPost[] = [
  {
    slug: "ultimate-guide-destination-weddings-india",
    title: "The Ultimate Guide to Destination Weddings in India",
    excerpt:
      "From the regal palaces of Rajasthan to the serene backwaters of Kerala, discover India's most enchanting wedding destinations and what makes each one truly special.",
    content: `
India offers an extraordinary tapestry of destinations, each weaving its own magic into your wedding celebration. Whether you dream of exchanging vows in a centuries-old palace or under the canopy of tropical palms, this guide walks you through the most sought-after destinations for luxury weddings.

## Rajasthan: The Royal Romance

Rajasthan remains the crown jewel of Indian destination weddings. Cities like Udaipur, Jaipur, and Jodhpur offer palatial venues that transform your celebration into a royal affair. The shimmering lakes, ornate havelis, and golden-hued forts create a backdrop that no amount of décor can replicate.

**Best Time:** October to March
**Budget Range:** ₹50 Lakhs – ₹5 Crores+
**Why Choose:** Unmatched grandeur, heritage venues, royal hospitality

## Goa: The Bohemian Dream

For couples seeking a relaxed, sun-kissed celebration, Goa delivers effortless charm. Beachfront ceremonies at sunset, barefoot receptions on the sand, and the perfect blend of Portuguese and Indian aesthetics create an unforgettable atmosphere.

**Best Time:** November to February
**Budget Range:** ₹25 Lakhs – ₹2 Crores
**Why Choose:** Beach vibes, relaxed atmosphere, vibrant nightlife

## Kerala: God's Own Wedding

Kerala's lush green landscapes, tranquil backwaters, and Ayurvedic traditions offer a wedding experience that nourishes the soul. Imagine a boat procession on the backwaters or a ceremony amidst tea plantations in Munnar.

**Best Time:** September to March
**Budget Range:** ₹30 Lakhs – ₹3 Crores
**Why Choose:** Natural beauty, cultural richness, wellness experiences

## Jim Corbett & Uttarakhand: Mountain Magic

For nature-loving couples, the foothills of the Himalayas present a dramatic canvas. Luxury resorts nestled in forests, with mountain peaks as your witness, create an intimate and awe-inspiring celebration.

**Best Time:** October to April
**Budget Range:** ₹20 Lakhs – ₹1.5 Crores
**Why Choose:** Intimate settings, nature immersion, cooler climate

## Making the Choice

The perfect destination depends on your vision, guest count, and the experience you want to create. At Manakatha Events, we help you navigate these choices with curated venue tours and destination consultations tailored to your story.
    `,
    coverImage: "/placeholder-hero-2.jpg",
    category: "Destinations",
    author: "Manakatha Team",
    authorRole: "Wedding Curators",
    date: "2026-06-28",
    readTime: "8 min read",
    featured: true,
    tags: ["destination weddings", "india", "rajasthan", "goa", "kerala"],
  },
  {
    slug: "wedding-decor-trends-2026",
    title: "Top Wedding Décor Trends Defining 2026",
    excerpt:
      "Explore the most captivating décor trends shaping luxury weddings this year — from living floral installations to immersive lighting experiences.",
    content: `
The world of wedding décor is constantly evolving, and 2026 brings a stunning blend of nature-inspired aesthetics, technological innovation, and deeply personal touches. Here are the trends redefining celebration spaces.

## Living Floral Architecture

Gone are the days of simple centerpieces. This year, we're seeing entire architectural structures made from living flowers — cascading walls, suspended gardens, and floral tunnels that guests walk through. Think wisteria canopies over dining tables and jasmine-covered mandaps.

## Immersive Lighting Experiences

Lighting has become a design element in its own right. From projection mapping that transforms venue walls into moving art, to thousands of fairy lights creating starlit ceilings, lighting sets the emotional tone of your celebration.

## Earth Tones & Organic Textures

The palette has shifted toward warm earth tones — terracotta, sage, dusty rose, and warm gold. Paired with organic textures like raw silk, handwoven fabrics, and natural wood, the result is sophisticated warmth.

## Personalized Micro-Moments

Couples are investing in intimate experiential corners — a chai station with their love story illustrated on cups, a fragrance bar with custom perfumes, or a handwritten note station for guests. These details create emotional connections.

## Sustainability-First Design

Eco-conscious celebrations are no longer a niche trend. Potted plants as favors, locally sourced flowers, reusable fabric draping, and digital invitations are becoming standard for luxury weddings that care.

## The Art of the Grand Entrance

The bridal entrance is becoming a theatrical production — think fog machines, choreographed lighting reveals, live musicians, and dramatic floral arches. It's the moment that sets the tone for the entire celebration.
    `,
    coverImage: "/decor-service-1.png",
    category: "Décor & Design",
    author: "Manakatha Team",
    authorRole: "Creative Directors",
    date: "2026-06-20",
    readTime: "6 min read",
    featured: true,
    tags: ["décor", "trends", "2026", "floral design", "lighting"],
  },
  {
    slug: "how-to-choose-perfect-wedding-venue",
    title: "How to Choose the Perfect Wedding Venue: A Complete Guide",
    excerpt:
      "Selecting the right venue is the most important decision you'll make. Learn the insider tips that luxury wedding planners use to find the perfect match.",
    content: `
Your venue is more than a location — it's the canvas for your love story. The right venue amplifies your vision, while the wrong one can create unnecessary stress. Here's how to make this crucial decision with confidence.

## Start with Your Vision, Not a Venue List

Before browsing venues, close your eyes and imagine your perfect celebration. Is it grand and royal, or intimate and garden-like? Do you hear the ocean, or the echo of marble hallways? Starting with feeling helps narrow down the right atmosphere.

## Guest Count Determines Everything

A venue that's too large feels empty; one that's too small feels cramped. Calculate your guest list first, then add 10-15% buffer. For Indian weddings, this often means planning for 300-500+ guests with adequate space for ceremonies, dining, and entertainment.

## Consider the Full Guest Experience

Think beyond the ceremony. How will guests arrive? Where will they stay? Is there space for mehendi, sangeet, haldi, and the reception? The best venues offer a complete ecosystem — or are located near supporting infrastructure.

## Inspect the Fine Print

Hidden costs can blow your budget. Ask about corkage fees, generator charges, parking, security deposits, noise restrictions, and overtime policies. Luxury venues often have exclusive vendor lists that limit your choices.

## Weather & Backup Plans

Outdoor venues in India are magical but unpredictable. Always have a weather backup plan. Ask venues about their contingency spaces and what happens if it rains on your open-air ceremony day.

## Trust Your Planner's Network

Experienced wedding planners have relationships with venue managers that can unlock better rates, preferred dates, and exclusive access. At Manakatha, our venue partnerships across India ensure you get the best value and experience.
    `,
    coverImage: "/venue-service-1.png",
    category: "Wedding Planning",
    author: "Manakatha Team",
    authorRole: "Event Strategists",
    date: "2026-06-12",
    readTime: "7 min read",
    featured: false,
    tags: ["venues", "planning", "guide", "tips"],
  },
  {
    slug: "pre-wedding-shoot-ideas-2026",
    title: "25 Stunning Pre-Wedding Shoot Ideas That Tell Your Story",
    excerpt:
      "Your pre-wedding shoot is the prologue to your love story. Discover creative concepts that go beyond the ordinary and capture your unique connection.",
    content: `
The pre-wedding shoot has evolved from a simple photo session to a full-fledged creative production. It's your chance to celebrate your relationship, create beautiful memories, and generate stunning visuals for your wedding stationery.

## Location-Based Concepts

### Heritage Sites & Palaces
Imagine shooting amidst the arches of a Rajasthani haveli, with golden hour light filtering through jharokhas. Heritage locations add instant drama and timelessness.

### Tea Plantations
The rolling green hills of Munnar or Darjeeling create a dreamy, romantic canvas. Misty mornings and the smell of fresh tea leaves add sensory poetry to your frames.

### Urban Chic
For city-loving couples, shoot in your favorite café, rooftop bar, or street art district. The contrast of modern life and romance creates compelling, relatable imagery.

## Thematic Concepts

### Bollywood Retro
Channel the glamour of golden-era Bollywood with vintage cars, retro outfits, and dramatic poses. Think 70s sunglasses, Ambassador cars, and old-world cinema charm.

### Travel Diaries
If you're a couple that travels, recreate iconic moments from your trips. Use props like maps, vintage suitcases, and travel journals to narrate your adventures.

### Seasonal Magic
Align your shoot with the season — cherry blossoms in spring, golden leaves in autumn, monsoon rain shoots with colorful umbrellas, or cozy winter shoots with bonfire and blankets.

## Making It Uniquely Yours

The best pre-wedding shoots are authentic to who you are. Include your pets, your hobbies, your favorite foods, or the place where you first met. Authenticity always photographs beautifully.
    `,
    coverImage: "/placeholder-hero-3.jpg",
    category: "Tips & Advice",
    author: "Manakatha Team",
    authorRole: "Creative Directors",
    date: "2026-06-05",
    readTime: "5 min read",
    featured: false,
    tags: ["pre-wedding", "photography", "ideas", "creative"],
  },
  {
    slug: "real-wedding-aisha-arjun-udaipur",
    title: "Aisha & Arjun: A Royal Lakeside Wedding in Udaipur",
    excerpt:
      "A three-day celebration at a heritage palace that blended Mughal elegance with contemporary luxury — relive every magical moment of this stunning Udaipur wedding.",
    content: `
When Aisha and Arjun came to us, they had one simple brief: "We want our guests to feel like royalty." What followed was a three-day celebration that transformed a heritage lakeside palace into a living fairy tale.

## Day 1: The Mehendi Garden Party

We transformed the palace courtyard into a vibrant Moroccan-inspired garden. Hand-painted tiles, cascading bougainvillea, brass lanterns, and live Sufi musicians created an atmosphere of warmth and joy. Guests lounged on embroidered floor cushions while artisans applied intricate mehendi designs.

## Day 2: The Sangeet Under Stars

The lakeside terrace became a glamorous stage with a custom LED dance floor overlooking Lake Pichola. Choreographed performances, a live Bollywood band, and a midnight fireworks display over the lake made this a night to remember.

## Day 3: The Grand Wedding

The ceremony mandap was a masterpiece — a 20-foot structure adorned with 50,000 white roses, jasmine strings, and gold-leaf detailing. Aisha arrived on a decorated boat across the lake, with flower petals floating on the water. The moment was pure cinema.

## The Details That Mattered

- Custom fragrance developed for the wedding — guests received bottles as favors
- Handwritten calligraphy menu cards for each meal
- A dedicated kid's zone with puppet shows and face painting
- Drone light show replacing traditional fireworks for an eco-friendly celebration

## The Couple's Words

*"Manakatha didn't just plan our wedding — they understood our story and brought it to life in ways we never imagined. Every detail was perfect."* — Aisha & Arjun

This wedding remains one of our proudest collaborations, a testament to what happens when trust meets creativity.
    `,
    coverImage: "/placeholder-hero-4.jpg",
    category: "Real Weddings",
    author: "Manakatha Team",
    authorRole: "Wedding Curators",
    date: "2026-05-25",
    readTime: "6 min read",
    featured: true,
    tags: ["real wedding", "udaipur", "lakeside", "luxury"],
  },
  {
    slug: "wedding-budget-planning-luxury",
    title: "Smart Budget Planning for Luxury Weddings Without Compromise",
    excerpt:
      "Luxury doesn't always mean limitless spending. Learn how to allocate your wedding budget strategically to create maximum impact where it matters most.",
    content: `
One of the most common myths about luxury weddings is that they require an unlimited budget. In reality, the most memorable celebrations are those where money is spent strategically, creating high-impact moments while managing costs intelligently.

## The 50-25-25 Rule

We recommend allocating your budget as follows:
- **50% on Venue & Hospitality** — This includes the venue, accommodation, catering, and beverages. This is where your guests spend the most time.
- **25% on Design & Production** — Décor, lighting, entertainment, and production. This creates the visual magic.
- **25% on Everything Else** — Photography, videography, attire, invitations, favors, and contingency.

## Where to Invest

### High-Impact Elements
- **Food & Beverage:** Guests remember exceptional food. Invest in quality cuisine and thoughtful presentation.
- **Lighting:** Good lighting transforms any venue. It's the most cost-effective way to create ambiance.
- **Photography & Video:** These are your lasting memories. Never compromise here.

### Smart Savings
- **Seasonal Flowers:** Choose in-season blooms that are abundant and affordable instead of importing.
- **Off-Peak Dates:** Midweek weddings or shoulder-season dates can save 20-40% on venue costs.
- **Digital Stationery:** Beautifully designed digital invitations can be more impactful than printed ones.

## The Hidden Costs Nobody Tells You About

- GST on venue and vendor charges (18%)
- Staff tips and service charges
- Generator and power backup costs
- Guest transportation and logistics
- Last-minute additions (always keep a 10% buffer)

## Working with a Planner Saves Money

Counterintuitively, hiring a professional planner often saves money. Our vendor relationships, negotiation expertise, and experience preventing costly mistakes consistently deliver savings that exceed our fee.
    `,
    coverImage: "/placeholder-hero-5.jpg",
    category: "Tips & Advice",
    author: "Manakatha Team",
    authorRole: "Event Strategists",
    date: "2026-05-15",
    readTime: "7 min read",
    featured: false,
    tags: ["budget", "planning", "tips", "luxury", "savings"],
  },
  {
    slug: "wedding-color-palettes-every-season",
    title: "Enchanting Wedding Color Palettes for Every Season",
    excerpt:
      "Color sets the mood for your entire celebration. Discover curated palettes for every season that create cohesive, stunning aesthetics from invitation to farewell.",
    content: `
Color is the silent storyteller of your wedding. It weaves through every element — from invitations and attire to décor and cuisine presentation. Choosing the right palette creates a cohesive visual narrative that elevates the entire experience.

## Spring: Fresh & Ethereal

**Palette:** Blush pink, sage green, lavender, soft gold
The spring palette celebrates new beginnings with soft, romantic hues. Think blooming gardens, pastel floral arrangements, and golden accents that catch the sunlight.

## Summer: Bold & Vibrant

**Palette:** Coral, turquoise, mango yellow, ivory
Summer calls for confident colors that match the season's energy. These warm, vibrant tones work beautifully for outdoor celebrations and beach weddings.

## Autumn: Rich & Warm

**Palette:** Burnt orange, deep burgundy, olive green, antique gold
Autumn's natural palette is inherently wedding-ready. These rich, warm tones create an atmosphere of intimacy and sophistication.

## Winter: Dramatic & Elegant

**Palette:** Emerald green, navy blue, champagne, ivory
Winter weddings are all about drama and elegance. Deep jewel tones paired with metallic accents create a luxurious, festive atmosphere.

## The Neutral Approach

**Palette:** Ivory, taupe, warm gray, blush
For couples who prefer timelessness over trends, a neutral palette with subtle variation is endlessly elegant and photographs beautifully in any setting.

## How We Apply Color

At Manakatha, we create a comprehensive color story that extends to every touchpoint — linens, lighting gels, flower selections, menu card printing, and even cocktail garnishes. This attention to detail creates the seamless luxury our clients love.
    `,
    coverImage: "/decor-service-4.png",
    category: "Décor & Design",
    author: "Manakatha Team",
    authorRole: "Creative Directors",
    date: "2026-05-08",
    readTime: "5 min read",
    featured: false,
    tags: ["colors", "palette", "décor", "seasons", "design"],
  },
  {
    slug: "indian-wedding-traditions-modern-twist",
    title: "Timeless Indian Wedding Traditions with a Modern Twist",
    excerpt:
      "Honor the beauty of Indian wedding traditions while adding your personal modern flair — from reimagined ceremonies to contemporary takes on classic rituals.",
    content: `
Indian weddings are a beautiful celebration of culture, family, and love. While traditions form the soul of these celebrations, modern couples are finding creative ways to honor their heritage while making it uniquely theirs.

## The Reimagined Baraat

The traditional baraat is getting creative upgrades. While the groom's grand entry remains, we're seeing couples arrive together, or brides making their own grand entrance. Dhol players are joined by saxophonists, and horse-drawn carriages are replaced by vintage cars or even boats.

## Mehendi as an Experience

Beyond the traditional mehendi application, this event is becoming an immersive experience. We create mehendi lounges with live music, interactive food stations, and activity corners where guests can create art or write wishes for the couple.

## The Personalized Pheras

While maintaining the sacred seven vows, couples are adding personal vows in languages they connect with. Bilingual ceremonies, pre-recorded video montages between rituals, and custom music selections are adding personal depth to sacred moments.

## Modern Mandap Design

The traditional mandap has evolved into an architectural statement. From minimalist acrylic structures to dramatic floral domes, the mandap now reflects the couple's aesthetic while respecting ritual requirements.

## Digital Meets Traditional

QR codes on ceremony programs that link to explanations of each ritual help multicultural guests understand and appreciate the traditions. Live-streamed ceremonies connect family members across the globe.

## The New Reception

The reception is becoming more dynamic — think interactive food experiences, live cooking stations, DJ-dance floor transitions, and after-parties that rival club openings. The traditional "stage sitting" is being replaced by mingling formats that encourage genuine connection.
    `,
    coverImage: "/placeholder-hero-6.jpg",
    category: "Trends",
    author: "Manakatha Team",
    authorRole: "Cultural Consultants",
    date: "2026-04-28",
    readTime: "6 min read",
    featured: false,
    tags: ["traditions", "modern", "indian wedding", "culture", "rituals"],
  },
];

/* ==========================================================================
   COFFEE IS NOT OPTIONAL — Editable Content Data
   You can add or edit recipes, interviews, reviews, prints, news, and facts
   right here without needing to change any page layout.
   ========================================================================== */

const COFFEE_DATA = {
  recipes: [
    {
      id: "v60-morning",
      title: "Morning V60 Pour Over",
      category: "Pour Over",
      image: "images/hero-pourover.svg",
      excerpt: "A bright, tea-like filter brew that brings out jasmine and bergamot notes in washed Ethiopian beans.",
      ratio: "1 : 16",
      grind: "Medium-Fine",
      temp: "93°C",
      time: "2:45 min",
      ingredients: [
        "15g lightly roasted washed Ethiopian coffee",
        "240g filtered water at 93°C",
        "Paper V60 filter (rinsed with hot water)"
      ],
      steps: [
        "Rinse the paper filter thoroughly to remove papery taste and preheat the carafe.",
        "Add ground coffee, make a gentle divot in the center, and pour 45g of water for the bloom.",
        "Swirl softly and wait 40 seconds while the coffee degasses.",
        "Pour in slow concentric circles to reach 140g by 1:15, then finish pouring to 240g by 1:45.",
        "Give one final gentle swirl and allow it to draw down cleanly around 2:45."
      ]
    },
    {
      id: "flash-iced-brew",
      title: "Japanese Flash Iced Coffee",
      category: "Cold Brew",
      image: "images/recipe-coffee.svg",
      excerpt: "Crisp, aromatic iced coffee brewed hot directly over ice to lock in delicate fruit acidity.",
      ratio: "1 : 15",
      grind: "Medium-Fine",
      temp: "94°C",
      time: "2:30 min",
      ingredients: [
        "20g light-to-medium roast coffee",
        "120g clear ice cubes in the server",
        "180g hot filtered water at 94°C"
      ],
      steps: [
        "Place 120g of ice directly inside your glass carafe before setting the dripper on top.",
        "Bloom the grounds with 40g of hot water for 35 seconds.",
        "Pour the remaining water slowly in two equal pulses until total water reaches 180g.",
        "Swirl the carafe gently until most ice melts, then pour over fresh ice and garnish with orange peel."
      ]
    },
    {
      id: "cardamom-cortado",
      title: "Spiced Cardamom Cortado",
      category: "Espresso",
      image: "images/barista-talk.svg",
      excerpt: "Double espresso balanced with silky micro-foam and a whisper of freshly crushed green cardamom.",
      ratio: "1 : 2 + Milk",
      grind: "Fine",
      temp: "60°C Milk",
      time: "1:30 min",
      ingredients: [
        "18g medium-dark espresso blend",
        "60ml whole milk or barista oat milk",
        "1 green cardamom pod, lightly cracked",
        "Optional: ½ tsp raw demerara sugar"
      ],
      steps: [
        "Place the crushed cardamom seeds (and optional sugar) directly into your warmed cortado glass.",
        "Pull a rich 36g double espresso shot over the spice so the heat releases the aroma.",
        "Steam milk to a velvety 60°C with minimal airy foam.",
        "Pour gently through the center and enjoy immediately while warm."
      ]
    },
    {
      id: "orange-espresso-tonic",
      title: "Blood Orange Espresso Tonic",
      category: "Signature",
      image: "images/bean-review.svg",
      excerpt: "A sunlit afternoon refresher layering sparkling botanical tonic with bright espresso and citrus zest.",
      ratio: "36g Shot",
      grind: "Fine",
      temp: "Chilled",
      time: "2:00 min",
      ingredients: [
        "1 double shot of chilled bright espresso",
        "150ml dry botanical tonic water",
        "1 slice blood orange or rosemary sprig",
        "Large crystal ice cubes"
      ],
      steps: [
        "Fill a tall glass with large ice cubes and pour in chilled tonic water slowly.",
        "Pull a double shot of espresso and let it rest for 20 seconds.",
        "Pour the espresso gently over the back of a spoon so it floats in a clean amber layer.",
        "Express an orange peel over the rim and serve with a sprig of rosemary."
      ]
    },
    {
      id: "slow-steep-cold",
      title: "16-Hour Linen Cold Brew",
      category: "Cold Brew",
      image: "images/cafe-interior.svg",
      excerpt: "Smooth, low-acid concentrate with dark chocolate sweetness—built for unhurried weekend mornings.",
      ratio: "1 : 8",
      grind: "Coarse",
      temp: "Room Temp",
      time: "16 hrs",
      ingredients: [
        "100g coarse-ground chocolatey coffee blend",
        "800g filtered water at room temperature",
        "Fine mesh strainer or cotton cloth filter"
      ],
      steps: [
        "Combine coffee and water in a glass jar, stirring slowly until all grounds are saturated.",
        "Cover and steep on the counter or in the fridge for 14 to 16 hours.",
        "Strain twice through a cloth filter for a crisp, sediment-free finish.",
        "Dilute 1:1 with cold water or milk over ice. Keeps fresh for up to 7 days."
      ]
    },
    {
      id: "honey-oat-flatwhite",
      title: "Wildflower Honey Flat White",
      category: "Signature",
      image: "images/hero-pourover.svg",
      excerpt: "Soft floral sweetness swirled into velvety oat milk and nutty caramel espresso.",
      ratio: "36g Shot",
      grind: "Fine",
      temp: "62°C Milk",
      time: "2:00 min",
      ingredients: [
        "18g medium roast coffee",
        "110ml barista oat milk",
        "1 tsp raw wildflower honey",
        "Pinch of flaky sea salt"
      ],
      steps: [
        "Drizzle wildflower honey and a tiny pinch of sea salt into the bottom of a ceramic cup.",
        "Extract a 36g espresso shot directly onto the honey and swirl until glossy.",
        "Steam oat milk to 62°C for a fine, silky micro-foam texture.",
        "Pour slowly to fold the sweetness evenly through the cup."
      ]
    }
  ],

  interviews: [
    {
      id: "maya-chen",
      name: "Maya Chen",
      role: "Head Roaster · Quiet Hour Coffee, Kyoto",
      image: "images/barista-talk.svg",
      quote: "A good morning cup should feel like opening a window, not flipping a switch.",
      excerpt: "On slowing down extraction, sourcing seasonal washed lots, and why silence belongs inside a café.",
      qa: [
        {
          q: "What first drew you to specialty coffee?",
          a: "A single cup of washed Kenyan coffee in a rainstorm. I didn't realize coffee could taste like blackcurrant and cedar instead of smoke. That curiosity turned into a ten-year obsession with water chemistry and roast curves."
        },
        {
          q: "What is one mistake home brewers make most often?",
          a: "Rushing the bloom and forgetting water temperature. Even switching to softer filtered water transforms the cup more dramatically than buying an expensive grinder."
        },
        {
          q: "How do you start your own mornings?",
          a: "Never with espresso. Always a quiet V60 poured beside the open kitchen window before checking my phone."
        }
      ]
    },
    {
      id: "mateo-alvarez",
      name: "Mateo Alvarez",
      role: "Founder & Barista · Studio Verbena, Lisbon",
      image: "images/cafe-interior.svg",
      quote: "Hospitality is just paying attention to how fast someone walks through the door.",
      excerpt: "Designing a sunlit ten-seat coffee bar built around ceramic craft, conversation, and unhurried mornings.",
      qa: [
        {
          q: "Why did you limit your café to just ten seats?",
          a: "When a room gets too loud, people stop tasting what's in the cup. With ten seats, I know almost everyone's morning rhythm—who wants silence, and who wants to talk about the new Colombian lot."
        },
        {
          q: "Favorite pairing on your menu right now?",
          a: "A honey-processed Costa Rican filter alongside a slice of olive oil lemon cake. The citrus notes wake each other up."
        },
        {
          q: "What keeps you excited about coffee culture?",
          a: "Seeing more people treat coffee like wine or tea—seasonal, agricultural, and shaped by the hands of the farmers who grew it."
        }
      ]
    },
    {
      id: "elena-rossi",
      name: "Elena Rossi",
      role: "Sensory Judge & Trainer · Milan",
      image: "images/bean-review.svg",
      quote: "Tasting notes aren't rules—they're just memories we borrow to describe a cup.",
      excerpt: "Breaking down cupping jargon so everyday drinkers can trust their own palate without feeling intimidated.",
      qa: [
        {
          q: "How can beginners train their palate?",
          a: "Start by tasting fruit, chocolate, and nuts intentionally. And always let your coffee cool down—most subtle sweetness only appears after the first five minutes."
        },
        {
          q: "Light roast or medium roast for everyday mornings?",
          a: "Medium-light is the sweet spot for most people. It keeps the brightness and origin character while giving you enough rounded caramel body to feel comforting."
        },
        {
          q: "What makes a café feel timeless to you?",
          a: "Natural light, honest stoneware, a clean grinder, and a barista who smiles without hovering."
        }
      ]
    }
  ],

  reviews: {
    beans: [
      {
        title: "Ethiopia Yirgacheffe — Worka",
        roaster: "Solstice Roasters",
        origin: "Gedeb, Ethiopia",
        roast: "Light",
        rating: "4.8 / 5",
        notes: ["Jasmine", "White Peach", "Bergamot"],
        image: "images/hero-pourover.svg",
        verdict: "Delicate, floral, and remarkably clean as it cools. Shines best in a V60 at 93°C."
      },
      {
        title: "Colombia Huila — Pink Bourbon",
        roaster: "Cinder & Clay",
        origin: "Huila, Colombia",
        roast: "Light–Medium",
        rating: "4.7 / 5",
        notes: ["Blood Orange", "Brown Sugar", "Hibiscus"],
        image: "images/bean-review.svg",
        verdict: "Juicy sweetness with a silky finish. Equally rewarding as flash iced coffee or morning filter."
      },
      {
        title: "Guatemala Antigua — Reserve",
        roaster: "Harbor Coffee Co.",
        origin: "Antigua, Guatemala",
        roast: "Medium",
        rating: "4.5 / 5",
        notes: ["Dark Cocoa", "Toasted Almond", "Fig"],
        image: "images/barista-talk.svg",
        verdict: "A comforting, balanced daily driver that cuts gracefully through oat or whole milk."
      }
    ],
    cafes: [
      {
        title: "Linen & Steam",
        roaster: "Kyoto, Japan",
        origin: "Minimalist · Sunlit",
        roast: "Filter Focus",
        rating: "4.9 / 5",
        notes: ["Ceramic Bar", "Quiet Room", "Hand Pour"],
        image: "images/cafe-interior.svg",
        verdict: "Pale travertine counters, soft morning shadows, and possibly the cleanest washed Gesha in the city."
      },
      {
        title: "Ochre Coffee House",
        roaster: "Copenhagen, Denmark",
        origin: "Warm · Neighborhood",
        roast: "Espresso & Bakery",
        rating: "4.7 / 5",
        notes: ["Cardamom Buns", "Oat Flat White", "Vinyl"],
        image: "images/recipe-coffee.svg",
        verdict: "Order the spiced cardamom bun while it's warm and grab a window stool with a cortado."
      },
      {
        title: "Atelier Verde",
        roaster: "Lisbon, Portugal",
        origin: "Courtyard · Slow Bar",
        roast: "Seasonal Menu",
        rating: "4.6 / 5",
        notes: ["Olive Courtyard", "Iced Tonic", "Art Prints"],
        image: "images/barista-talk.svg",
        verdict: "Half coffee bar, half quiet print studio—an effortless place to lose two hours with a notebook."
      }
    ]
  },

  prints: [
    {
      id: "print-ritual",
      title: "No. 01 — The Morning Ritual",
      format: "Digital Print & A3 Poster",
      theme: "poster--sage",
      kicker: "Edition I · Ivory & Sage",
      artTitle: "The Ritual, Slowed Down",
      script: "morning pour",
      caption: "Archival Matte Aesthetic"
    },
    {
      id: "print-botanical",
      title: "No. 02 — Coffea Arabica Study",
      format: "Fine Art Poster",
      theme: "poster--ivory",
      kicker: "Botanical Plate 04",
      artTitle: "Coffea Arabica",
      script: "origin & leaf",
      caption: "Warm Linen Tone"
    },
    {
      id: "print-espresso",
      title: "No. 03 — Double Shot Notes",
      format: "Digital Download / A4",
      theme: "poster--plum",
      kicker: "Barista Study Series",
      artTitle: "Ratio 1 : 2",
      script: "velvet crema",
      caption: "Deep Plum Edition"
    },
    {
      id: "print-coast",
      title: "No. 04 — Cold Brew Atlas",
      format: "A3 Wall Print",
      theme: "poster--ocean",
      kicker: "Summer Issue",
      artTitle: "Steep & Wait",
      script: "sixteen hours",
      caption: "Muted Ocean Slate"
    },
    {
      id: "print-sand",
      title: "No. 05 — Quiet Hours",
      format: "Digital Wallpaper & Print",
      theme: "poster--sand",
      kicker: "Typography Print",
      artTitle: "Coffee Is Not Optional",
      script: "always",
      caption: "Warm Sand Stock"
    },
    {
      id: "print-night",
      title: "No. 06 — Roast Spectrum",
      format: "Poster & Studio Print",
      theme: "poster--espresso",
      kicker: "Field Guide 02",
      artTitle: "Light to Dark",
      script: "first crack",
      caption: "Espresso Ink Edition"
    }
  ],

  facts: [
    "Coffee beans are actually the roasted seeds inside a bright red fruit called a coffee cherry.",
    "Water makes up roughly 98.5% of a brewed filter coffee—which is why mineral balance transforms flavor so dramatically.",
    "Lighter roasts generally retain slightly more caffeine by volume than darker roasts because dark roasting expands the bean.",
    "The world's oldest surviving coffee house traces back to Constantinople in the mid-1500s, earning the nickname 'Schools of the Wise.'",
    "Letting a hot pour-over cool for 4 to 5 minutes unlocks sweeter, more complex fruit aromatics that high heat masks."
  ],

  news: [
    {
      date: "December 2026",
      title: "Fresh Harvest Arrivals: Washed Ethiopian Lots Hit Roasteries",
      summary: "Early micro-lots from Gedeb and Yirgacheffe are showing bright bergamot, honeyed apricot, and crisp tea-like clarity."
    },
    {
      date: "November 2026",
      title: "The Rise of Low-Volume 'Listening' Coffee Bars",
      summary: "Independent cafés in Tokyo, Lisbon, and Copenhagen are trading loud espresso rush hours for 12-seat rooms built around ceramics and vinyl."
    },
    {
      date: "October 2026",
      title: "Why Home Brewers Are Switching to Custom Water Recipes",
      summary: "Simple mineral packets have made balanced brew water accessible—no lab equipment required, just a jug and a kettle."
    },
    {
      date: "September 2026",
      title: "Compostable Filter Paper Innovations",
      summary: "Two Japanese paper mills introduced unbleached bamboo-blend filters that deliver faster drawdowns with zero papery aftertaste."
    }
  ]
};

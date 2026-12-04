import type { Brand } from "@/lib/types";

export const brands: Brand[] = [
  {
    slug: "apple",
    updated: "2026-12-04",
    name: "Apple",
    overview:
      "Apple makes the MacBook Air and MacBook Pro, both built around Apple Silicon. The lineup is small but consistently leads on performance per watt, battery life, and display quality.",
    strengths: ["Excellent battery life", "Strong performance per watt", "Great displays and speakers", "Long software support"],
    weaknesses: ["High prices in Canada", "Limited gaming library", "No upgradeable RAM or storage", "Few ports on the Air"],
    buyerProfile: "Students, creators, and professionals who value battery life and a polished ecosystem.",
    bestUseCases: ["Video editing", "Programming", "Everyday use", "School"],
    faq: [
      { q: "Are MacBooks worth it in Canada?", a: "For creators and people who value battery life, yes. Budget buyers and gamers are better served by Windows laptops." },
      { q: "Can you upgrade a MacBook's RAM?", a: "No. RAM and storage are fixed at purchase, so buy more than you think you need." },
      { q: "What is the cheapest MacBook in Canada?", a: "The MacBook Air 13 (M4). When we tested it (June 2026) it was $1,399 CAD at Apple Canada and $1,349 at Best Buy Canada; Apple Canada now sells the M5 model instead, from $1,799 CAD (checked December 4, 2026). Students can save more with Apple's education pricing." },
      { q: "Should I buy the MacBook Air M4 or M5?", a: "The M4 if you can still find it: it cost about $100 less when we tested both (June 2026) and lasted longer in our battery test (18 hours versus 16.8). The M5 is faster and scored slightly higher overall (8.6 versus 8.5)." },
    ],
    seoTitle: "Apple MacBook Prices in Canada (2026): Every MacBook Tested & Which to Buy",
    sections: [
      {
        heading: "How much is a MacBook in Canada?",
        body: [
          "Checked December 4, 2026: the [MacBook Air 13 (M5)](/laptop/reviews/apple/macbook-air-13-m5) in the configuration we tested (16 GB, 512 GB) is $1,799 CAD at Apple Canada. These are the lowest prices we recorded at Canadian retailers at time of testing (June 2026), not re-checked since: [MacBook Air 13 (M4)](/laptop/reviews/apple/macbook-air-13-m4) from $1,349 CAD (Best Buy Canada; $1,399 at Apple), [MacBook Air 15 (M4)](/laptop/reviews/apple/macbook-air-15-m4) from $1,649 (Best Buy; $1,699 at Apple), and [MacBook Pro 14 (M4 Pro)](/laptop/reviews/apple/macbook-pro-14-m4-pro) from $2,749 (Best Buy; $2,799 at Apple). Apple Canada no longer sells the M4 models, so check retailers for remaining stock.",
          "Every model we tested has 16 GB of RAM or more. Upgrading storage at purchase is expensive, so decide how much you need before you order; see [how much RAM you need](/laptop/learn/how-much-ram-do-you-need).",
        ],
      },
      {
        heading: "Which MacBook should you buy?",
        body: [
          "Most people should buy the MacBook Air 13: it weighs 1.24 kg, lasted 18 hours (M4) in our web battery test and handles school, office work and photo edits easily. Choose the Air 15 for a bigger screen with the same chip and 18.4 hours of battery. Choose the MacBook Pro 14 for video editing, music production and large code builds: it exported our test video in 2.6 minutes versus 7.2 for the Air 13 (M4), and it is the highest-scoring laptop we have tested at 9.0/10.",
          "Compare them: [Air 13 M4 vs Air 13 M5](/laptop/compare/macbook-air-13-m4-vs-macbook-air-13-m5), [Air 13 vs Air 15](/laptop/compare/macbook-air-13-m4-vs-macbook-air-15-m4) and [MacBook Pro 14 vs Air 15](/laptop/compare/macbook-pro-14-m4-pro-vs-macbook-air-15-m4).",
        ],
      },
      {
        heading: "Is a MacBook better than a Windows laptop?",
        body: [
          "On battery life and build, usually yes: Apple laptops hold four of the top five spots on our [best laptops of 2026](/laptop/reviews/best/laptop) ranking. Windows laptops win on price, touchscreens, gaming and choice. Read our [Mac vs Windows guide](/laptop/learn/mac-vs-windows-laptop) or browse the [best MacBooks](/laptop/reviews/best/macbook) and [best Windows laptops](/laptop/reviews/best/windows).",
        ],
      },
      {
        heading: "When do MacBooks go on sale in Canada?",
        body: [
          "Apple rarely discounts its own store, but Best Buy Canada, Amazon.ca and Costco cut MacBook prices around Black Friday, Boxing Day and back-to-school season. Students get education pricing year-round; see [student laptop discounts in Canada](/laptop/learn/student-laptop-discounts-canada) and [Boxing Day laptop deals](/laptop/learn/boxing-day-laptop-deals-canada).",
        ],
      },
    ],
  },
  {
    slug: "lenovo",
    name: "Lenovo",
    overview:
      "Lenovo's range spans ThinkPad business laptops, Yoga convertibles, IdeaPad budget machines, and Legion gaming laptops. ThinkPads are known for their keyboards and durability.",
    strengths: ["Best-in-class keyboards", "Durable ThinkPad builds", "Wide range and price points", "Good upgradeability on many models"],
    weaknesses: ["Confusing model naming", "Webcams are often average", "Premium models get expensive"],
    buyerProfile: "Business users, programmers, and gamers who want durable, practical machines.",
    bestUseCases: ["Business", "Programming", "Gaming"],
    faq: [
      { q: "Are ThinkPads good for programming?", a: "Yes. They offer excellent keyboards, strong performance options, and good Linux support." },
      { q: "What is the difference between Legion and ThinkPad?", a: "Legion is Lenovo's gaming line; ThinkPad is its business line focused on durability and typing." },
    ],
  },
  {
    slug: "dell",
    updated: "2026-12-04",
    name: "Dell",
    overview:
      "Dell makes the premium XPS line, business-focused Latitude laptops, and budget Inspiron models. The XPS line is known for compact, premium ultraportables.",
    strengths: ["Premium XPS build quality", "Good business support options", "Strong displays", "Reliable warranties"],
    weaknesses: ["Limited ports on XPS", "Minimalist keyboards divide users", "Budget Inspirons feel cheap"],
    buyerProfile: "Professionals and travellers who want a premium, compact Windows laptop.",
    bestUseCases: ["Business", "Travel", "Everyday use"],
    seoTitle: "Dell Laptops Canada (2026): XPS 13, 14 & 16 Tested, CAD Prices & Which to Buy",
    sections: [
      {
        heading: "What is the best Dell laptop in Canada?",
        body: [
          "The [Dell XPS 14 (2026)](/laptop/reviews/dell/xps-14-2026) is the best Dell laptop we have tested at 8.4/10. It pairs an Intel Core Ultra 7 358H with 32 GB of RAM, a 14.5-inch touchscreen that scored 9.3/10 for display, and 15.5 hours of battery life in our web test. It costs $2,299 CAD at Dell Canada.",
          "If you want the same premium build for less, the [Dell XPS 13 9350](/laptop/reviews/dell/xps-13-9350) was $1,499 CAD when we tested it (June 2026), weighs 1.19 kg and lasted 15.2 hours. Creators who need a GPU should look at the [XPS 16 9640](/laptop/reviews/dell/xps-16-9640) ($3,199 at time of testing) with an RTX 4070.",
        ],
      },
      {
        heading: "Which Dell laptop should you buy: XPS 13, 14 or 16?",
        body: [
          "Buy the XPS 13 for travel and office work: it is the lightest and cheapest, but has only two Thunderbolt ports and a Snapdragon chip that runs some older x86 apps through emulation. Buy the XPS 14 if you want an Intel chip, 32 GB of RAM and the best screen in the lineup. Buy the XPS 16 only for video editing or 3D work: it exported our test video in 4.6 minutes versus 9.0 for the XPS 14 and 9.6 for the XPS 13, but it weighs 2.1 kg and lasted 9 hours.",
          "Compare them directly: [XPS 13 vs XPS 14](/laptop/compare/xps-13-9350-vs-xps-14-2026) and [XPS 13 vs XPS 16](/laptop/compare/xps-13-9350-vs-xps-16-9640).",
        ],
      },
      {
        heading: "Is a Dell laptop with a Core i5 good enough?",
        body: [
          "For school, office work and browsing, yes. A current Intel Core Ultra 5 (the successor to Core i5) is fast enough for everyday work, and the gap to a Core Ultra 7 is small outside of long exports and code builds. What matters more on a budget Dell is 16 GB of RAM, an SSD and a screen brighter than 300 nits. Our [Core i5 vs i7 guide](/laptop/learn/core-i5-vs-i7-laptop) shows the measured difference.",
          "Dell's budget Inspiron line is where you will find most Core i5 and Core Ultra 5 configurations. The highest-ranked Core Ultra 5 laptop in our current rankings is the [Acer Swift Go 14 (2025)](/laptop/reviews/acer/swift-go-14-2025), $949 when we tested it (June 2026), which scored 8.1/10; see the [best laptops under $1,000](/laptop/reviews/best/under-1000).",
        ],
      },
      {
        heading: "Does Dell make gaming laptops?",
        body: [
          "Yes, under the Alienware brand. Dell's XPS laptops are not gaming machines: the XPS 16 averaged 78 fps in our 1080p High suite, while the [ASUS ROG Zephyrus G16 (2026)](/laptop/reviews/asus/rog-zephyrus-g16-2026) averaged 165 fps. For gaming, start with our [best gaming laptops in Canada](/laptop/reviews/best/gaming).",
        ],
      },
      {
        heading: "Where is the cheapest place to buy a Dell laptop in Canada?",
        body: [
          "When we priced them at time of testing (June 2026), Dell Canada's own store was the cheapest or tied for cheapest on every XPS model: the XPS 13 was $1,499 at Dell versus $1,549 at Best Buy, and the XPS 14 was $2,299 versus $2,349. Dell runs its biggest sales around Black Friday and Boxing Week; see [Boxing Day laptop deals in Canada](/laptop/learn/boxing-day-laptop-deals-canada).",
        ],
      },
      {
        heading: "Dell vs HP vs Lenovo: which is better?",
        body: [
          "Dell wins on premium displays and compact XPS designs, Lenovo on keyboards and ThinkPad durability, and HP on 2-in-1s. Read our full [Dell vs HP vs Lenovo comparison](/laptop/learn/dell-vs-hp-vs-lenovo-laptops), or see the [Dell XPS 13 vs MacBook Air 15](/laptop/compare/macbook-air-15-m4-vs-dell-xps-13-9350) and [XPS 13 vs ThinkPad X1 Carbon](/laptop/compare/thinkpad-x1-carbon-gen-12-vs-dell-xps-13-9350).",
        ],
      },
    ],
    faq: [
      { q: "Is the Dell XPS good for travel?", a: "Yes. The XPS 13 9350 weighs 1.19 kg and lasted 15.2 hours in our battery test, though it has only two ports." },
      { q: "What is the best Dell laptop for students?", a: "The Dell XPS 13 9350 ($1,499 CAD at time of testing, June 2026) for its weight and battery life. On a tighter budget, a non-Dell pick like the Acer Swift Go 14 ($949 at time of testing) scored higher on value in our tests." },
      { q: "Are Dell laptops cheaper at Costco or Best Buy in Canada?", a: "Not usually. In our price checks at time of testing (June 2026), Dell Canada's own store matched or beat Best Buy on every XPS model; Costco listed the XPS 13 for $1,479 but it was out of stock." },
    ],
  },
  {
    slug: "hp",
    name: "HP",
    overview:
      "HP's lineup includes premium Spectre and Envy laptops, business EliteBooks, and budget Pavilions. Spectre convertibles stand out for design and OLED displays.",
    strengths: ["Attractive premium designs", "Good OLED options", "Strong 2-in-1 lineup", "Wide retail availability in Canada"],
    weaknesses: ["Budget models vary in quality", "Battery life is mid-pack", "Bloatware on consumer models"],
    buyerProfile: "Hybrid workers and buyers who want a stylish convertible or premium clamshell.",
    bestUseCases: ["Hybrid work", "Media", "Business"],
    faq: [
      { q: "Is the HP Spectre x360 good for work?", a: "Yes. It is a flexible 2-in-1 with an excellent OLED touchscreen, suited to hybrid work." },
    ],
  },
  {
    slug: "asus",
    name: "ASUS",
    overview:
      "ASUS spans ROG and TUF gaming laptops, Zenbook ultraportables, and budget Vivobooks and Chromebooks. ROG gaming laptops are among the best-cooled compact options.",
    strengths: ["Strong gaming lineup", "Good OLED Zenbooks", "Competitive value", "Innovative designs"],
    weaknesses: ["Software can be cluttered", "Build quality varies by line", "Support is hit or miss"],
    buyerProfile: "Gamers and value-focused buyers who want performance for the price.",
    bestUseCases: ["Gaming", "Creative work", "Budget"],
    faq: [
      { q: "Are ASUS ROG laptops good?", a: "Yes. ROG laptops offer strong gaming performance and good cooling, often in compact bodies." },
    ],
  },
  {
    slug: "acer",
    name: "Acer",
    overview:
      "Acer is known for value across the Aspire and Swift everyday lines, Predator and Nitro gaming laptops, and a strong Chromebook range.",
    strengths: ["Excellent value", "Good upgradeability on Aspire", "Wide budget range", "Solid Chromebooks"],
    weaknesses: ["Average displays on budget models", "Plastic builds", "Mediocre webcams"],
    buyerProfile: "Budget buyers and students who want the most laptop for the money.",
    bestUseCases: ["Budget", "School", "Everyday use"],
    faq: [
      { q: "Are Acer laptops reliable?", a: "Acer's value lineup is reliable for everyday use, though build materials are basic at lower prices." },
    ],
  },
  {
    slug: "microsoft",
    updated: "2026-12-04",
    name: "Microsoft Surface",
    overview:
      "Microsoft's Surface line includes the Surface Laptop and Surface Pro. They are known for clean design, tall 3:2 displays, and tight Windows integration.",
    strengths: ["Polished design", "Tall, sharp 3:2 displays", "Good battery life", "Clean software"],
    weaknesses: ["Limited ports", "Few configuration options", "Premium pricing"],
    buyerProfile: "Students and professionals who want a refined Windows experience.",
    bestUseCases: ["School", "Business", "Travel"],
    seoTitle: "Microsoft Surface Laptop Canada (2026): Price, Tested Review & Surface Laptop vs Pro",
    sections: [
      {
        heading: "How much is a Surface Laptop in Canada?",
        body: [
          "The [Surface Laptop 7 (13.8-inch)](/laptop/reviews/microsoft/surface-laptop-7-13) we tested, with a Snapdragon X Plus, 16 GB of RAM and a 512 GB SSD, was $1,499 CAD at Microsoft Canada and $1,449 at Best Buy Canada when we tested it (June 2026); we have not re-checked these prices since. Higher configurations with a Snapdragon X Elite or more storage cost more, and Microsoft's biggest discounts land around Black Friday and Boxing Week.",
        ],
      },
      {
        heading: "Is the Surface Laptop 7 worth it?",
        body: [
          "Yes, for students and office workers. It scored 8.3/10 in our testing, lasted 16 hours in our web battery test, weighs 1.34 kg and has a sharp 3:2 touchscreen that shows more of a document than a 16:9 panel. The trade-offs are a Snapdragon (Arm) chip that runs a few older Windows apps through emulation, limited ports, and weak gaming performance at 16 fps in our 1080p High suite.",
        ],
      },
      {
        heading: "Surface Laptop or Surface Pro: which should you buy?",
        body: [
          "Buy the Surface Laptop if you type a lot or work on your lap: it has a proper built-in keyboard and a larger battery. Buy the Surface Pro if you want a tablet first, plan to draw or take handwritten notes with the Surface Pen, and are fine paying extra for the detachable keyboard. For a laptop that also folds into a tablet, see our [best 2-in-1 laptops](/laptop/reviews/best/2-in-1).",
        ],
      },
      {
        heading: "Surface Laptop vs MacBook Air vs Dell XPS 13",
        body: [
          "The [MacBook Air 13 (M4)](/laptop/reviews/apple/macbook-air-13-m4) cost less at time of testing ($1,399 CAD, June 2026), lasted 18 hours versus 16 and scored 8.5/10, but has no touchscreen. The [Dell XPS 13 9350](/laptop/reviews/dell/xps-13-9350) was the same price and is lighter at 1.19 kg, with only two ports. Compare them side by side: [Surface Laptop 7 vs XPS 13](/laptop/compare/xps-13-9350-vs-surface-laptop-7-13) and [Surface Laptop 7 vs ThinkPad X1 Carbon](/laptop/compare/thinkpad-x1-carbon-gen-12-vs-surface-laptop-7-13).",
        ],
      },
    ],
    faq: [
      { q: "Is the Surface Laptop good for students?", a: "Yes. The Surface Laptop 7 lasted 16 hours in our battery test, weighs 1.34 kg and has a tall 3:2 touchscreen that suits reading and note-taking." },
      { q: "Does the Surface Laptop 7 have a touchscreen?", a: "Yes. Every Surface Laptop 7 has a 3:2 touchscreen. It supports the Surface Pen, but it does not fold into a tablet." },
      { q: "Can the Surface Laptop run all Windows apps?", a: "Most of them. It runs Windows 11 on an Arm-based Snapdragon chip, so native and emulated apps work, but some older programs, anti-cheat games and specialised drivers may not." },
      { q: "Where is the Surface Laptop cheapest in Canada?", a: "When we tested it (June 2026), Best Buy Canada had the 13.8-inch Surface Laptop 7 at $1,449 CAD, versus $1,499 at Microsoft Canada. We have not re-checked these prices since, so compare both before you buy." },
    ],
  },
  {
    slug: "msi",
    updated: "2026-12-04",
    name: "MSI",
    seoTitle: "MSI Laptops Canada (2026): Stealth 16 Tested, Prices & Cheapest MSI Gaming Laptops",
    overview: "MSI focuses on gaming and creator laptops, from the Stealth and Raider gaming lines to the Creator and Prestige series. In Canada MSI laptops sell mainly through Canada Computers, Best Buy and Amazon.ca rather than an MSI web store.",
    strengths: ["Strong gaming performance", "Creator-focused options", "High-refresh displays"],
    weaknesses: ["Bulkier designs", "Average battery life", "Software polish"],
    buyerProfile: "Gamers and creators who want raw performance.",
    bestUseCases: ["Gaming", "Creative work"],
    sections: [
      {
        heading: "Are MSI laptops good?",
        body: [
          "MSI's gaming laptops are fast but trade battery life and weight for it. The [MSI Stealth 16 AI (2025)](/laptop/reviews/msi/stealth-16-ai-2025) we tested scored 7.8/10: its RTX 4080 averaged 122 fps in our 1080p High game suite and exported our test video in 3.0 minutes, one of the fastest results we have recorded, but it weighs 1.99 kg and lasted 7.2 hours on battery.",
        ],
      },
      {
        heading: "Where can you buy MSI laptops in Canada?",
        body: [
          "MSI sells through retailers rather than its own Canadian store. When we tested it (June 2026) the Stealth 16 AI was $2,999 CAD at Canada Computers and $3,099 at Best Buy Canada; we have not re-checked these prices since. Prices on MSI gaming laptops move a lot during Black Friday and Boxing Week; see [Boxing Day laptop deals in Canada](/laptop/learn/boxing-day-laptop-deals-canada).",
        ],
      },
      {
        heading: "What is the cheapest MSI laptop?",
        body: [
          "MSI's entry-level gaming lines (Thin, Cyborg and Katana) and its Modern office line are its cheapest models. Budget gaming laptops in this class often save money with dim, narrow-gamut screens and single-channel RAM, so check both before you buy.",
          "The cheapest gaming laptop we recommend is the [ASUS TUF Gaming A15 (2025)](/laptop/reviews/asus/tuf-gaming-a15-2025), $1,299 CAD when we tested it (June 2026), which averaged 104 fps with an RTX 4060. See the [best budget gaming laptops](/laptop/reviews/best/budget-gaming) and [how to choose a gaming laptop](/laptop/learn/how-to-choose-a-gaming-laptop).",
        ],
      },
      {
        heading: "MSI vs ASUS ROG vs Lenovo Legion",
        body: [
          "In our testing the [ASUS ROG Zephyrus G16 (2026)](/laptop/reviews/asus/rog-zephyrus-g16-2026) is the fastest gaming laptop at 165 fps, and the [Lenovo Legion Pro 5 (2025)](/laptop/reviews/lenovo/legion-pro-5-2025) delivers 118 fps for $2,499, $500 less than the Stealth 16. The Stealth's advantages are its 100% DCI-P3 screen and fast video exports. Compare: [Stealth 16 vs Zephyrus G14](/laptop/compare/rog-zephyrus-g14-2025-vs-stealth-16-ai-2025) and [Stealth 16 vs Legion Pro 5](/laptop/compare/legion-pro-5-2025-vs-stealth-16-ai-2025).",
        ],
      },
    ],
    faq: [
      { q: "Are MSI laptops good for editing?", a: "Yes. The Stealth 16 AI exported our test video in 3.0 minutes and its screen covers 100% of DCI-P3, so it suits video and photo work as well as gaming." },
      { q: "Are MSI laptops reliable?", a: "MSI's gaming laptops are built for performance first. Expect heavier bodies and shorter battery life than ultraportables; register the laptop for warranty, since support runs through MSI rather than the retailer after the return window." },
      { q: "Where is the best place to buy an MSI laptop in Canada?", a: "When we tested it (June 2026), Canada Computers had the lowest price on the Stealth 16 AI ($2,999 CAD), ahead of Best Buy Canada ($3,099); check both for today's price. Amazon.ca also lists MSI laptops but stock varies." },
    ],
  },
  {
    slug: "samsung",
    updated: "2026-12-04",
    name: "Samsung",
    seoTitle: "Samsung Laptops Canada (2026): Galaxy Book5 Pro Tested, Price & Where to Buy",
    overview: "Samsung's Galaxy Book line offers thin, light laptops with excellent AMOLED displays and tight integration with Galaxy phones. In Canada they sell through Samsung's own store, Best Buy and Amazon.ca.",
    strengths: ["Excellent AMOLED displays", "Thin and light", "Good Galaxy ecosystem integration"],
    weaknesses: ["Fewer models sold in Canada than in the U.S.", "Average performance under load", "Few ports"],
    buyerProfile: "Galaxy phone owners who want a light, vivid-screen laptop.",
    bestUseCases: ["Media", "Everyday use", "Travel"],
    sections: [
      {
        heading: "What is the best Samsung laptop in Canada?",
        body: [
          "The [Samsung Galaxy Book5 Pro 14 (2025)](/laptop/reviews/samsung/galaxy-book5-pro-14-2025) scored 8.4/10 in our testing. It has an Intel Core Ultra 7 258V, 16 GB of RAM, a 14-inch AMOLED screen that covers 100% of DCI-P3 and scored 9.2/10 for display, weighs 1.23 kg and lasted 15 hours in our web battery test.",
        ],
      },
      {
        heading: "How much is the Galaxy Book5 Pro in Canada?",
        body: [
          "When we tested it (June 2026) it was $1,649 CAD at Best Buy Canada and $1,699 at Samsung Canada; Samsung Canada now sells the Galaxy Book6 line, so check retailers for remaining Book5 Pro stock. Samsung often bundles earbuds or a discount for Galaxy phone owners, and its largest laptop sales fall around Black Friday and Boxing Week.",
        ],
      },
      {
        heading: "Is a Samsung laptop worth it?",
        body: [
          "Yes, if you want the best screen in a light 14-inch laptop or already use a Galaxy phone: Quick Share, phone notifications and camera sharing work best inside Samsung's ecosystem. If you do not need those, the [ASUS Zenbook 14 OLED (2025)](/laptop/reviews/asus/zenbook-14-oled-2025) uses the same Core Ultra 7 258V, lasted 15.6 hours and cost $1,499 when we tested it (June 2026). Compare: [Zenbook 14 OLED vs Galaxy Book5 Pro](/laptop/compare/zenbook-14-oled-2025-vs-galaxy-book5-pro-14-2025).",
        ],
      },
      {
        heading: "Galaxy Book5 Pro vs MacBook Air",
        body: [
          "The [MacBook Air 13 (M4)](/laptop/reviews/apple/macbook-air-13-m4) cost less at time of testing ($1,399 CAD, June 2026) and lasted longer at 18 hours. The Galaxy Book5 Pro wins on screen (AMOLED, 100% DCI-P3 versus 95%) and runs Windows. See [MacBook Air 15 vs Galaxy Book5 Pro](/laptop/compare/macbook-air-15-m4-vs-galaxy-book5-pro-14-2025) and our [Mac vs Windows guide](/laptop/learn/mac-vs-windows-laptop).",
        ],
      },
    ],
    faq: [
      { q: "Is the Galaxy Book good for media?", a: "Yes. The Galaxy Book5 Pro's AMOLED screen covered 100% of DCI-P3 in our testing and scored 9.2/10 for display, one of the best results among 14-inch laptops." },
      { q: "Can you buy Samsung laptops in Canada?", a: "Yes. Samsung Canada, Best Buy Canada and Amazon.ca sell the Galaxy Book5 line, though Canada gets fewer models and configurations than the U.S." },
      { q: "Do Samsung laptops work with iPhones?", a: "Yes, as normal Windows laptops. The extra phone features (Quick Share, notifications, camera sharing) work best with Galaxy phones." },
    ],
  },
  { slug: "lg", name: "LG", overview: "LG's gram line is known for being extremely light for its screen size, with large displays and long battery life.", strengths: ["Very lightweight", "Large screens", "Long battery life"], weaknesses: ["Flexy chassis", "Premium pricing", "Average speakers"], buyerProfile: "Travellers who want the lightest large-screen laptop.", bestUseCases: ["Travel", "Business"], faq: [{ q: "Why is the LG gram so light?", a: "LG uses a magnesium alloy chassis to cut weight, which slightly reduces rigidity." }] },
  { slug: "razer", name: "Razer", overview: "Razer's Blade laptops combine premium aluminium builds with strong gaming hardware in a clean, professional design.", strengths: ["Premium aluminium build", "Strong gaming hardware", "Clean design"], weaknesses: ["Very expensive", "Runs warm", "Average battery life"], buyerProfile: "Gamers who want a premium, understated gaming laptop.", bestUseCases: ["Gaming", "Creative work"], faq: [{ q: "Is the Razer Blade worth it?", a: "It is for buyers who want premium build and gaming power in one machine, but it carries a price premium." }] },
  { slug: "gigabyte", name: "Gigabyte", overview: "Gigabyte's Aorus and Aero lines target gamers and creators with high-performance hardware at competitive prices.", strengths: ["Competitive performance pricing", "Creator-focused Aero line", "High-refresh displays"], weaknesses: ["Bulky", "Average battery life", "Limited Canadian retail"], buyerProfile: "Performance buyers who want value.", bestUseCases: ["Gaming", "Creative work"], faq: [{ q: "Are Gigabyte laptops good value?", a: "Yes, they often undercut bigger brands on performance per dollar." }] },
  {
    slug: "framework",
    updated: "2026-12-04",
    name: "Framework",
    seoTitle: "Framework Laptop Canada (2026): CAD Prices, Shipping & Tested Review",
    // Answers the top clicking query ("framework laptop canada", #7) in the first sentence.
    // Only what Framework's own pages state: CAD store, free FedEx shipping on laptop orders
    // (Framework knowledge base), and the DIY Edition. No duties claim (no Framework source).
    lede:
      "Yes, you can buy a Framework laptop in Canada: Framework sells the Laptop 12, 13 and 16 direct from its own online store with prices in CAD and ships laptop orders free by FedEx. The Laptop 13 we tested cost {price:framework-laptop-13-2025}. The DIY Edition, which arrives without RAM, an SSD or an operating system, is the cheaper way in if you have your own parts.",
    overview:
      "Framework builds modular, repairable laptops with swappable ports and user-upgradeable RAM, storage and mainboards. In Canada, Framework sells direct online with prices in CAD; you will not find it at Best Buy, Costco or Staples. We tested the Framework Laptop 13 (2025) with an AMD Ryzen AI 7 350.",
    strengths: ["Highly repairable, with a public parts store", "User-upgradeable RAM, SSD and mainboard", "Swappable expansion-card ports", "Long-term value: upgrade instead of replace"],
    weaknesses: ["Sold online only in Canada (no retail stores)", "Average battery life (11.4 h in our test)", "60 Hz screen with 80% DCI-P3 at this price", "Costs more than similarly specced mainstream laptops"],
    buyerProfile: "Developers, Linux users, students and tinkerers who want a laptop they can repair and upgrade for many years.",
    bestUseCases: ["Programming", "Linux", "Everyday use", "Working from home"],
    sections: [
      {
        heading: "Can you buy a Framework laptop in Canada?",
        body: [
          "Yes. Framework sells the Framework Laptop 13 and Laptop 16 directly to Canada through its online store, with prices in Canadian dollars and shipping to Canadian addresses. Sales tax (GST/HST/PST) is added at checkout. Framework does not sell through Canadian retail chains, so you cannot try one in a store.",
        ],
      },
      {
        heading: "How much is a Framework Laptop 13 in Canada?",
        body: [
          "The configuration we tested (Ryzen AI 7 350, 16 GB RAM, 512 GB SSD, Windows 11) cost $1,799 CAD when we tested it (June 2026); check Framework's Canadian store for today's price. The DIY Edition is cheaper because you can supply your own RAM, SSD and operating system, which also makes it popular with Linux users.",
        ],
      },
      {
        heading: "Is the Framework Laptop 13 worth it?",
        body: [
          "It is worth it if repairability and upgrades matter to you. It scored 7.7/10 in our testing, weighs 1.3 kg and lasted 11.4 hours in our web battery test. If you only care about speed, battery and screen for the money, an ASUS Zenbook 14 OLED or MacBook Air 13 scores higher for less. Read the [full Framework Laptop 13 review](/laptop/reviews/framework/laptop-13-2025).",
        ],
      },
      {
        heading: "Which Framework laptop is best: Laptop 12, 13 or 16?",
        body: [
          "The Laptop 13 is the light, portable choice for coding, school and travel, and the one most buyers should get. The Laptop 12 is a smaller touchscreen 2-in-1 aimed at students, with slower chips. The Laptop 16 adds a bigger screen, a swappable input deck and an optional discrete-GPU expansion bay for gaming and creative work, at the cost of weight and price. Full breakdown: [which Framework laptop to buy in Canada](/laptop/learn/which-framework-laptop-to-buy-canada).",
        ],
      },
      {
        heading: "What is the cheapest Framework laptop in Canada?",
        body: [
          "The Laptop 12 has the lowest starting price. For a Laptop 13, the cheapest routes are a refurbished Outlet unit when one is available, or the DIY Edition fitted with RAM and an SSD you already own. Choosing a previous-generation mainboard saves more, and you can swap in a newer board later.",
        ],
      },
      {
        heading: "Can you buy a refurbished or used Framework laptop in Canada?",
        body: [
          "Framework's online Outlet sells refurbished and factory-seconds laptops and mainboards when stock is available; check whether it ships to Canada at the time you buy. Because every part is replaceable, a used Framework is a safer buy than most used laptops: a worn battery, keyboard or port can be swapped for a modest cost.",
        ],
      },
      {
        heading: "How does the Framework Laptop compare to other laptops?",
        body: [
          "Our tested head-to-heads: [Framework Laptop 13 vs MacBook Air 13](/laptop/compare/macbook-air-13-m4-vs-laptop-13-2025), [Framework vs ThinkPad X1 Carbon](/laptop/compare/thinkpad-x1-carbon-gen-12-vs-laptop-13-2025), [Framework vs ASUS Zenbook 14 OLED](/laptop/compare/zenbook-14-oled-2025-vs-laptop-13-2025) and [Framework vs Dell XPS 13](/laptop/compare/laptop-13-2025-vs-xps-13-9350). Or put it next to any laptop in the [compare tool](/laptop/tools/compare). For other strong coding machines, see the [best laptops for programming](/laptop/reviews/best/programming) and [best laptops for Linux](/laptop/reviews/best/linux).",
        ],
      },
    ],
    faq: [
      { q: "Does Framework ship to Canada?", a: "Yes. Framework sells directly to Canada through its website, with prices in CAD and delivery to Canadian addresses. Taxes are calculated at checkout." },
      { q: "Can you upgrade a Framework laptop?", a: "Yes. RAM, storage, ports, battery, keyboard, display and even the mainboard are user-replaceable with the included screwdriver." },
      { q: "Is Framework good for Linux?", a: "Yes. Framework officially supports Ubuntu and Fedora on the Laptop 13 and 16, and the DIY Edition ships without an operating system." },
      { q: "Can you buy a Framework laptop at Best Buy or Costco in Canada?", a: "No. In Canada, Framework laptops are sold only through Framework's own online store." },
      { q: "What is the battery life of the Framework Laptop 13?", a: "The Framework Laptop 13 (2025) lasted 11.4 hours in our web-browsing battery test at 150 nits." },
      { q: "Which Framework laptop should I buy?", a: "The Framework Laptop 13 for most people. Choose the Laptop 12 for a small touchscreen 2-in-1 for school, or the Laptop 16 for a 16-inch screen and an optional discrete GPU." },
      { q: "Is a Framework laptop better than a MacBook Air?", a: "Not on battery or speed: the MacBook Air 13 (M4) lasted 18 hours in our test versus 11.4 for the Framework Laptop 13, and costs less. The Framework is better if you want to repair, upgrade or run Linux on your laptop for many years." },
    ],
  },
];

export function getBrand(slug: string): Brand | undefined {
  return brands.find((b) => b.slug === slug);
}

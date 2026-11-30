import emergingMarketsImg from "@/assets/insight-emerging-markets.jpg";
import emergingMarketsAvif from "@/assets/insight-emerging-markets.jpg?format=avif&w=720&quality=55";
import emergingMarketsWebp from "@/assets/insight-emerging-markets.jpg?format=webp&w=720&quality=68";
import euRegulationsImg from "@/assets/insight-eu-regulations.jpg";
import euRegulationsAvif from "@/assets/insight-eu-regulations.jpg?format=avif&w=720&quality=55";
import euRegulationsWebp from "@/assets/insight-eu-regulations.jpg?format=webp&w=720&quality=68";
import aiTradeDataImg from "@/assets/insight-ai-trade-data.jpg";
import aiTradeDataAvif from "@/assets/insight-ai-trade-data.jpg?format=avif&w=720&quality=55";
import aiTradeDataWebp from "@/assets/insight-ai-trade-data.jpg?format=webp&w=720&quality=68";
import supplyChainImg from "@/assets/insight-supply-chain.jpg";
import supplyChainAvif from "@/assets/insight-supply-chain.jpg?format=avif&w=720&quality=55";
import supplyChainWebp from "@/assets/insight-supply-chain.jpg?format=webp&w=720&quality=68";
import aseanFtaImg from "@/assets/insight-asean-fta.jpg";
import aseanFtaAvif from "@/assets/insight-asean-fta.jpg?format=avif&w=720&quality=55";
import aseanFtaWebp from "@/assets/insight-asean-fta.jpg?format=webp&w=720&quality=68";
import complianceChecklistImg from "@/assets/insight-compliance-checklist.jpg";
import complianceChecklistAvif from "@/assets/insight-compliance-checklist.jpg?format=avif&w=720&quality=55";
import complianceChecklistWebp from "@/assets/insight-compliance-checklist.jpg?format=webp&w=720&quality=68";

export type Article = {
  slug: string;
  title: string;
  image: string;
  imageAvif: string;
  imageWebp: string;
  imageAlt: string;
  excerpt: string;
  category: string;
  date: string;
  dateISO?: string;
  dateModifiedISO?: string;
  autoPublished?: boolean;
  readTime: string;
  content: string[];
  seoTitle?: string;
  seoDescription?: string;
  searchKeywords?: string[];
  byline?: string;
  sections?: { id: string; heading: string; paragraphs: string[] }[];
  faqs?: { question: string; answer: string }[];
  sources?: { label: string; url: string }[];
};

export const articles: Article[] = [
  {
    slug: "dgft-niryat-disha-msme-export-support-2026",
    image: complianceChecklistImg,
    imageAvif: complianceChecklistAvif,
    imageWebp: complianceChecklistWebp,
    imageAlt: "Export compliance checklist with pen and coffee under warm lamp light",
    title: "DGFT Expands Niryat Disha Support: What MSME Exporters Should Check",
    excerpt:
      "Three DGFT amendments widen the reach of freight support, market-access assistance and eligible export certification under the Export Promotion Mission. Here is what Indian MSME exporters should review before planning an activity or incurring costs.",
    category: "Trade Policy",
    date: "Nov 24, 2026",
    dateISO: "2026-11-24",
    readTime: "5 min",
    seoTitle: "DGFT Niryat Disha 2026: MSME Export Support & Eligibility | GTI",
    seoDescription:
      "DGFT's November 2026 Niryat Disha changes explained: MAS airfare assistance, LIFT freight reimbursement and TRACE testing and certification support for eligible MSME exporters.",
    searchKeywords: [
      "DGFT Niryat Disha 2026",
      "Niryat Disha scheme for MSME exporters",
      "Export Promotion Mission",
      "MAS airfare assistance",
      "LIFT freight reimbursement",
      "TRACE testing and certification support",
      "DGFT Trade Notice 35/2026-27",
      "DGFT Trade Notice 36/2026-27",
      "DGFT Trade Notice 37/2026-27",
    ],
    byline: "Global Trade Intell Research Desk",
    content: [],
    sections: [
      {
        id: "niryat-disha-november-2026-amendments",
        heading: "What changed under DGFT Niryat Disha in November 2026?",
        paragraphs: [
          "DGFT issued three amendments under Niryat Disha on 17 November 2026: Trade Notices 35, 36 and 37/2026-27 for Market Access Support (MAS), Logistics Interventions for Freight and Transport (LIFT), and Trade Regulations, Accreditation and Compliance Enablement (TRACE). The Department of Commerce summarised them in a Press Information Bureau release on 18 November."
        ]
      },
      {
        id: "mas-airfare-assistance",
        heading: "Market Access Support (MAS): revised airfare assistance",
        paragraphs: [
          "The preceding-year export-turnover ceiling for eligible airfare support at Buyer-Seller Meets, trade fairs and trade delegations has risen from ₹75 lakh to ₹50 crore. Reimbursement is up to 95% of eligible economy-class airfare for Micro and Small enterprises and 80% for other eligible exporters, within prescribed regional caps. The specified new-IEC registration period and organising-agency membership period before an event have each been reduced from six months to three months. This is not a general travel grant."
        ]
      },
      {
        id: "lift-freight-reimbursement",
        heading: "LIFT: freight reimbursement for eligible MSME exporters",
        paragraphs: [
          "DGFT's detailed notice identifies 308 low-export-intensity districts across 21 States/UTs; the PIB release describes wider programme coverage increasing from 13 to 34 States/UTs. Partial freight reimbursement is available to eligible MSMEs shipping from listed districts, except for negative-list items. Covered movement points now include Land Customs Stations and Integrated Check Posts with attached CFS, and inland waterways are recognised alongside road and rail. The minimum distance falls from 200 km to 100 km; inland freight reimbursement is capped at 400 km, including multimodal movement. Air-freight support also covers Jammu & Kashmir and Ladakh, in addition to the North Eastern Region. Claims require freight invoices, proof of payment, shipping bills and e-way bills; land-frontier exports also require the accepted Bill of Export."
        ]
      },
      {
        id: "trace-testing-certification-support",
        heading: "TRACE: expanded eligible testing and certification list",
        paragraphs: [
          "The annexure of eligible testing, inspection and certification entries has expanded from 462 to 600. This widens the list; it does not make every test or certificate eligible. Match the exact requirement to the current annexure and TRACE guidelines before placing an order."
        ]
      },
      {
        id: "exporter-eligibility-and-documentation-checks",
        heading: "What exporters should check before incurring costs",
        paragraphs: [
          "Before incurring costs, identify the relevant intervention and check the current operational guidelines. For MAS, verify turnover, event, delegate, organiser-membership and airfare-ceiling conditions. For LIFT, confirm MSME status, district, product negative-list status, route, distance and supporting shipment evidence. For TRACE, confirm that the proposed test or certificate is included in the eligible list. Retain quotations, invoices, payment proof and resulting certificates or reports.",
          "The amendments apply prospectively from 17 November 2026; all other provisions of the earlier guidelines remain in force. Reimbursement is conditional on meeting the scheme rules, claim approval and available budget. A district or product appearing in a list does not by itself establish entitlement."
        ]
      },
      {
        id: "implications-for-indian-msme-exporters",
        heading: "What these changes mean for Indian MSME exporters",
        paragraphs: [
          "These changes may help qualifying MSMEs manage selected market-development, freight and compliance costs. They are conditional support measures, not assured subsidies. Export costing, product-market viability and destination-market compliance remain essential."
        ]
      }
    ],
    faqs: [
      {
        question: "What is Niryat Disha under the Export Promotion Mission?",
        answer: "This article covers three Niryat Disha interventions amended by DGFT on 17 November 2026: Market Access Support (MAS), Logistics Interventions for Freight and Transport (LIFT), and Trade Regulations, Accreditation and Compliance Enablement (TRACE)."
      },
      {
        question: "How much airfare assistance is available under MAS?",
        answer: "The amended provisions provide reimbursement of up to 95% of eligible economy-class airfare for Micro and Small enterprises and up to 80% for other eligible exporters, subject to prescribed regional caps and the scheme's event, delegate and other eligibility conditions."
      },
      {
        question: "What is the minimum distance for LIFT freight reimbursement?",
        answer: "The amended minimum distance is 100 km. Inland freight reimbursement is capped at 400 km, including multimodal movement, subject to the detailed LIFT guidelines and other eligibility conditions."
      },
      {
        question: "Does every export test or certificate qualify under TRACE?",
        answer: "No. The eligible testing, inspection and certification annexure has expanded from 462 to 600 entries, but exporters must match the specific test or certificate to the current eligible list and TRACE guidelines before incurring the expense."
      },
      {
        question: "Are Niryat Disha reimbursements automatic?",
        answer: "No. Reimbursement depends on compliance with the applicable scheme rules, supporting documents, claim approval and available budget. Inclusion of a district, product or activity in a list does not by itself establish entitlement."
      }
    ],
    sources: [
      {
        label: "Press Information Bureau — Department of Commerce amends four Export Promotion Mission interventions (18 November 2026)",
        url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2337815&lang=1&reg=48"
      },
      {
        label: "DGFT Trade Notice 35/2026-27 — Market Access Support (official APEDA-hosted PDF)",
        url: "https://apeda.gov.in/sites/default/files/dgft_trade_notice/Trade_Notice_35_2026_27.pdf"
      },
      {
        label: "DGFT Trade Notice 36/2026-27 — LIFT freight and transport (official APEDA-hosted PDF)",
        url: "https://apeda.gov.in/sites/default/files/dgft_trade_notice/Trade_Notice_36_2026_27.pdf"
      },
      {
        label: "DGFT Trade Notice 37/2026-27 — TRACE eligible testing, inspection and certification list (official trade notice register)",
        url: "https://apeda.gov.in/dgft-trade-notice"
      }
    ],
  },
  {
    slug: "eu-trade-defence-indian-steel-pvdf-exports-2026",
    image: euRegulationsImg,
    imageAvif: euRegulationsAvif,
    imageWebp: euRegulationsWebp,
    imageAlt: "EU regulation documents and a small EU flag on a warm-lit wooden table",
    title: "EU Trade Defence: What Indian Steel and PVDF Exporters Need to Know",
    excerpt:
      "The EU has imposed a definitive 9.5% anti-dumping duty on specified Indian cold-rolled steel and introduced customs registration for specified Indian-origin PVDF. The legal status, product scope and exporter response are different in each case.",
    category: "Trade Policy",
    date: "Nov 24, 2026",
    dateISO: "2026-11-24",
    readTime: "7 min",
    content: [
      "Two recent EU trade-defence developments warrant attention from Indian manufacturers and exporters. One is a definitive anti-dumping duty on specified cold-rolled flat steel products. The other is customs registration of specified PVDF imports while an anti-dumping investigation continues. They should not be treated as equivalent: the steel duty is in force, while the PVDF registration preserves the possibility of a future retroactive duty if the legal conditions are ultimately met.",
      "Cold-rolled flat steel: a definitive 9.5% duty. Commission Implementing Regulation (EU) 2026/2547 was adopted on 13 November 2026, published in the EU Official Journal on 16 November and entered into force on 17 November 2026. It imposes a definitive anti-dumping duty of 9.5% on the net, free-at-Union-frontier price, before duty, for the specified products originating in India. The regulation sets the Indian rate at 9.5% for the named Indian producers, other cooperating producers and all other imports originating in India.",
      "The measure is limited to certain flat-rolled products of iron or non-alloy steel, or other alloy steel, excluding stainless steel, of all widths, cold-rolled (cold-reduced), not clad, plated or coated, and not further worked than cold-rolled. The regulation also specifies exclusions, including electrical flat-rolled products, certain annealed black plates below 0.35 mm thickness, silicon-electrical steel and high-speed steel. The listed CN codes include ex 7209 15 00, 7209 16 90, 7209 17 90, 7209 18 91, ex 7209 18 99, ex 7209 25 00, 7209 26 90, 7209 27 90, 7209 28 90, 7211 23 30, ex 7211 23 80, ex 7211 29 00, 7225 50 80 and 7226 92 00, with specified TARIC subcodes. The word “ex” is important: the measure covers only the part of a tariff heading that meets the regulation's product description.",
      "For exporters, the practical point is that neither a broad product label such as “cold-rolled steel” nor a tariff code on its own is enough to determine whether the duty applies. Check the steel grade, width, thickness, coating or plating, further processing, product form and origin against Article 1 of the regulation. The regulation also requires a prescribed manufacturer declaration on a valid commercial invoice for use of the applicable producer-specific TARIC additional code. Indian suppliers should align the manufacturer details, invoice declaration and TARIC information with their EU importer and customs broker before shipment or clearance.",
      "PVDF: registration, not a definitive duty. The Commission initiated an anti-dumping investigation on 28 October 2026 concerning PVDF originating in India, China and Japan, following a complaint lodged on 14 September 2026. Commission Implementing Regulation (EU) 2026/2532 was adopted on 16 November, published on 17 November and entered into force on 18 November 2026. It directs EU customs authorities to register imports of PVDF in primary form, including specified copolymers containing vinylidene fluoride and other monomers. The product is classified under CN code ex 3904 69 80 and TARIC codes 3904 69 80 97 and 3904 69 80 98. Registration is set to expire nine months after the regulation entered into force.",
      "Registration does not mean that a definitive anti-dumping duty has already been imposed, nor does it establish a final finding of dumping or injury. Its purpose is to allow duties to be collected retroactively on registered imports if definitive duties are later imposed and the legal conditions for retroactive collection are satisfied. The regulation refers to dumping-margin estimates in the complaint, but expressly states that the Commission cannot yet estimate any possible future liability. Those complaint estimates must not be presented as Commission findings or as the current duty rate.",
      "The PVDF scope is defined by the product description and its primary form, including the specified copolymers, as well as the relevant tariff classification. Exporters should not assume that every finished article or every product that uses PVDF as an ingredient is automatically covered. Equally, they should not assume that a different commercial grade name or a different declaration by itself removes a product from scope. Confirm the material composition, physical form, CN/TARIC classification and country of origin with the EU importer and customs broker.",
      "What Indian exporters should do now. First, screen every EU-bound steel or PVDF product against the exact legal product description, exclusions and tariff references; obtain a documented classification and scope review where there is doubt. Second, confirm country of origin and manufacturer identity, and check that invoices, packing lists, technical specifications and customs declarations are consistent. Third, review open quotations, contracts, goods in transit and planned shipments with the EU buyer. For steel within scope, factor the definitive 9.5% anti-dumping duty into landed-cost discussions and confirm who bears the cost under the agreed delivery and pricing terms. For PVDF within scope, discuss the registration status and possible future retroactive exposure with the importer; do not describe a future duty as already payable.",
      "Finally, Indian PVDF producers and exporters should preserve transaction-level sales data, price lists, production and cost records, raw-material consumption, inventory records, product specifications and relevant related-party information. These records may be important if the Commission seeks information during the investigation. Monitor the official investigation notice and case file for procedural deadlines and requests. A delayed response or incomplete cost and sales evidence can make it harder for an exporter to present its case.",
      "The key distinction. For specified Indian cold-rolled flat steel, the EU's 9.5% definitive anti-dumping duty has applied since 17 November 2026. For specified Indian-origin PVDF, customs registration has applied since 18 November 2026, but the investigation remains ongoing and any future duty, rate and retroactive collection will depend on the Commission's findings and the applicable legal conditions. Product scope, origin and documentation should be checked before any commercial decision is made."
    ],
    sources: [
      {
        label: "European Commission — definitive duties on certain cold-rolled flat steel products (16 November 2026)",
        url: "https://policy.trade.ec.europa.eu/news/commission-imposes-anti-dumping-duties-certain-cold-rolled-flat-steel-products-2026-11-16_en"
      },
      {
        label: "Commission Implementing Regulation (EU) 2026/2547 — cold-rolled flat steel",
        url: "https://eur-lex.europa.eu/eli/reg_impl/2026/2547/oj"
      },
      {
        label: "Commission Implementing Regulation (EU) 2026/2532 — PVDF customs registration",
        url: "https://eur-lex.europa.eu/eli/reg_impl/2026/2532/oj"
      },
      {
        label: "Notice C/2026/5554 — initiation of the PVDF anti-dumping proceeding",
        url: "https://eur-lex.europa.eu/eli/C/2026/5554/oj"
      },
      {
        label: "European Commission Trade Defence — PVDF investigation, case AD764",
        url: "https://tron.trade.ec.europa.eu/investigations/case-view?caseId=2915"
      }
    ],
  },
  {
    slug: "top-10-emerging-export-markets-2026",
    image: emergingMarketsImg,
    imageAvif: emergingMarketsAvif,
    imageWebp: emergingMarketsWebp,
    imageAlt: "Sunlit desk with a world map marked with pins, notebook and coffee",
    title: "Top 10 Emerging Export Markets in 2026",
    excerpt:
      "Discover which markets are poised for significant growth and how to position your business to take advantage.",
    category: "Market Trends",
    date: "Apr 10, 2026",
    dateISO: "2026-04-10",
    readTime: "5 min",
    content: [
      "Global trade is shifting. As supply chains diversify away from concentrated hubs, a new wave of high-growth destinations is emerging for exporters in 2026.",
      "From Vietnam and Indonesia in Southeast Asia, to Mexico's nearshoring boom, to the rapid industrialisation of East Africa, the opportunity set has never been wider — or more nuanced.",
      "In this analysis we rank the ten markets we believe deserve the most attention this year, based on GDP growth, import demand, trade-agreement coverage, and ease of market entry for mid-sized exporters.",
      "Each market profile includes the leading product categories, typical buyer profiles, and the regulatory checkpoints you should clear before your first shipment.",
    ],
  },
  {
    slug: "understanding-new-eu-trade-regulations",
    image: euRegulationsImg,
    imageAvif: euRegulationsAvif,
    imageWebp: euRegulationsWebp,
    imageAlt: "EU regulation documents and a small EU flag on a warm-lit wooden table",
    title: "Understanding New EU Trade Regulations",
    excerpt:
      "A comprehensive breakdown of the latest EU trade policy changes and their impact on exporters worldwide.",
    category: "Trade Policy",
    date: "Apr 5, 2026",
    dateISO: "2026-04-05",
    readTime: "8 min",
    content: [
      "The European Union continues to be one of the most demanding regulatory environments in the world — and one of the most rewarding markets for exporters who get compliance right.",
      "The 2026 updates touch carbon border adjustments (CBAM), digital product passports, and revised rules of origin under several preferential trade agreements.",
      "This article walks through the most material changes, what they mean for documentation, and how to avoid the most common reasons shipments are held at the border.",
    ],
  },
  {
    slug: "ai-transforming-trade-data-analysis",
    image: aiTradeDataImg,
    imageAvif: aiTradeDataAvif,
    imageWebp: aiTradeDataWebp,
    imageAlt: "Laptop showing glowing trade analytics charts on a cozy evening desk",
    title: "How AI Is Transforming Trade Data Analysis",
    excerpt:
      "Machine learning and AI are revolutionizing how businesses analyze trade flows and predict market movements.",
    category: "Technology",
    date: "Mar 28, 2026",
    dateISO: "2026-03-28",
    readTime: "6 min",
    content: [
      "Trade data has always been abundant, but until recently it was hard to turn into actionable intelligence. AI changes that.",
      "Modern models can ingest HS-coded shipment records, freight rates, and macro indicators to surface demand shifts weeks before they show up in traditional reports.",
      "We look at the practical use cases — buyer discovery, price benchmarking, and risk monitoring — and what to look for when evaluating an AI-driven trade intelligence platform.",
    ],
  },
  {
    slug: "supply-chain-resilience-lessons",
    image: supplyChainImg,
    imageAvif: supplyChainAvif,
    imageWebp: supplyChainWebp,
    imageAlt: "Container port at golden sunset with cranes and a cargo ship",
    title: "Supply Chain Resilience: Lessons from 2025",
    excerpt:
      "Key takeaways from last year's supply chain disruptions and strategies for building more resilient networks.",
    category: "Supply Chain",
    date: "Mar 20, 2026",
    dateISO: "2026-03-20",
    readTime: "7 min",
    content: [
      "2025 reminded every exporter that resilience is no longer optional. From the Red Sea diversions to extreme weather affecting key ports, single-source supply chains were repeatedly tested.",
      "The exporters who weathered the year best had three things in common: diversified routing, transparent tier-2 supplier visibility, and contractual flexibility with buyers.",
      "We break down each of those practices with concrete examples and a checklist you can apply to your own operation this quarter.",
    ],
  },
  {
    slug: "asean-free-trade-agreements",
    image: aseanFtaImg,
    imageAvif: aseanFtaAvif,
    imageWebp: aseanFtaWebp,
    imageAlt: "Southeast Asian trade port town at golden hour with crates of goods",
    title: "ASEAN Free Trade Agreements: Opportunities for Exporters",
    excerpt:
      "How to leverage ASEAN's expanding trade agreements for competitive advantage in Southeast Asian markets.",
    category: "Market Trends",
    date: "Mar 12, 2026",
    dateISO: "2026-03-12",
    readTime: "6 min",
    content: [
      "ASEAN has quietly become one of the most preferential trade blocks in the world, with overlapping FTAs covering nearly every major economy.",
      "For exporters, the real value is not just lower tariffs — it's the cumulation rules that let you blend inputs across the region to qualify for preferential origin.",
      "This piece explains how to read a certificate of origin, when RCEP beats bilateral FTAs, and the documentation traps that catch first-time shippers.",
    ],
  },
  {
    slug: "export-compliance-checklist",
    image: complianceChecklistImg,
    imageAvif: complianceChecklistAvif,
    imageWebp: complianceChecklistWebp,
    imageAlt: "Export compliance checklist with pen and coffee under warm lamp light",
    title: "Export Compliance Checklist for New Exporters",
    excerpt:
      "Essential steps every new exporter should follow to ensure compliance with international trade regulations.",
    category: "Compliance",
    date: "Mar 5, 2026",
    dateISO: "2026-03-05",
    readTime: "4 min",
    content: [
      "Compliance failures are the most expensive — and most preventable — mistakes a new exporter can make. A held shipment can wipe out the margin on an entire order.",
      "Our 12-point checklist walks through HS classification, restricted-party screening, licensing, packing and labelling, INCOTERMS selection, and the documentation pack your freight forwarder will expect.",
      "Use it as a pre-shipment sign-off before every first order to a new destination.",
    ],
  },
  {
    slug: "us-section-301-proposed-tariffs-india-14-economies-2026",
    image: euRegulationsImg,
    imageAvif: euRegulationsAvif,
    imageWebp: euRegulationsWebp,
    imageAlt: "EU flag beside trade-policy documents, representing the European Union among the economies covered by the U.S. Section 301 proposals.",
    title: "U.S. Section 301 Proposals: India and 13 Other Economies",
    excerpt:
      "USTR's 25 November 2026 determinations cover 14 economies. India's proposed additional duties could reach 25%, subject to existing Section 301 duties and specified exemptions. The proposal is open for comment; no effective date is specified in the India notice.",
    category: "Trade Policy",
    date: "Nov 27, 2026",
    dateISO: "2026-11-27",
    dateModifiedISO: "2026-11-27",
    autoPublished: true,
    readTime: "5 min",
    seoTitle: "U.S. Section 301 Proposals: India & 13 Economies | GTI",
    seoDescription:
      "USTR's 25 November Section 301 proposals cover 14 economies. India's proposed extra duties could reach 25%, with exemptions; comments close 5 January 2027.",
    searchKeywords: [
      "U.S. Section 301 India proposal 2026",
      "proposed U.S. tariffs on Indian goods",
      "USTR Section 301 determinations 14 economies",
      "India U.S. tariff comment deadline January 2027",
      "U.S. importer tariff exposure India",
      "Section 301 tariff exemptions and HTSUS",
    ],
    byline: "Global Trade Intell Research Desk",
    content: [],
    sections: [
      {
        id: "section301-14-economy-determinations",
        heading: "What USTR announced on 25 November",
        paragraphs: [
          "On 25 November 2026, the Office of the U.S. Trade Representative (USTR) announced Section 301 determinations concerning structural excess capacity and manufacturing production in 14 economies: China, the European Union, Singapore, Switzerland, Indonesia, Malaysia, Cambodia, Thailand, Korea, Vietnam, Taiwan, Bangladesh, Japan and India. USTR said it had not made determinations for Mexico or Norway at this stage, although both were among the 16 economies originally investigated.",
          "USTR determined that the identified acts, policies and practices in the 14 economies are unreasonable and burden or restrict U.S. commerce under Section 301 of the Trade Act of 1974. It also proposed additional duties for public comment. These proposed duties are not currently in force; the India notice does not specify an effective date.",
        ],
      },
      {
        id: "india-proposed-tariffs-and-comment-dates",
        heading: "India: proposed duties and the comment timetable",
        paragraphs: [
          "For India, USTR proposes to consider additional tariffs of up to 25% on goods of India, net of existing Section 301 tariffs, with specified exemptions. The notice lists certain Section 232-related product categories—including specified metal articles, vehicles and parts, wood products, patented pharmaceutical articles and semiconductor articles—and further product-specific HTSUS lines in an annex. Exporters must check the exact subheading and country of origin; a broad product description is not enough.",
          "USTR's supporting report highlights steel, solar, health and information and communications technology (ICT), but the proposed tariff action is framed more broadly for goods of India, subject to exclusions. The notice also invites comment on a possible reduced-rate mechanism for certain textile and apparel volumes. USTR proposes to consider a 17% rate if India reaches a responsive Agreement on Reciprocal Trade with the United States. This is conditional proposal language, not a rate now applicable or a guaranteed outcome.",
          "The India notice sets 5 January 2027 as the deadline for written comments and requests to appear with a summary of testimony. The Section 301 Committee hearing is scheduled to begin on 25 January 2027. Written comments use docket USTR-2026-0731; requests to appear use USTR-2026-0741.",
        ],
      },
      {
        id: "exporter-importer-action-checklist",
        heading: "What exporters and U.S. importers should check now",
        paragraphs: [
          "Exporters selling to the United States and U.S. importers should build a product-level exposure list: map each item to its U.S. HTSUS subheading and country of origin; compare the line with the notice's exemptions and annex; record existing Section 301 duties and other relevant measures; and model potential exposure separately from current landed cost. A flat 25% uplift across every shipment would be misleading.",
          "Businesses with affected products may consider submitting evidence on product exclusions, supply availability, potential disruption, textile mechanisms or the proposed rate before the deadline. Submissions should be supported by verifiable product and trade data. Confirm classification and procedure with a U.S. customs broker or trade counsel; do not assume an exemption applies until the relevant HTSUS line and notice conditions are checked.",
          "GTI can help organise product-level HS/HTS classification, origin and trade-compliance information for a preliminary exposure review. For export-import documentation and customs compliance support, see GTI's Trade Compliance & Documentation service or use the consultation option below.",
        ],
      },
    ],
    faqs: [
      {
        question: "Are the proposed Section 301 duties on Indian goods already in force?",
        answer:
          "No. USTR's India notice invites public comments and schedules a hearing. It does not specify an effective date for the proposed additional duties. They should not be treated as duties currently payable under this investigation.",
      },
      {
        question: "Does the India proposal apply only to steel, solar, health and ICT products?",
        answer:
          "No. Those sectors are highlighted in USTR's supporting report, but the proposed tariff action is framed more broadly for goods of India, subject to the notice's specified exemptions and annex. Product-level HTSUS checking is necessary.",
      },
      {
        question: "What are the India comment and hearing dates?",
        answer:
          "Written comments and requests to appear with a summary of testimony are due by 5 January 2027. The Section 301 Committee hearing is scheduled to begin on 25 January 2027.",
      },
      {
        question: "Does the proposed 17% rate automatically apply if India signs a trade agreement?",
        answer:
          "No. USTR proposes to consider a 17% rate if India reaches a reciprocal trade agreement responsive to the investigation. It is conditional proposal language, not an automatic or currently effective tariff rate.",
      },
    ],
    sources: [
      {
        label: "USTR — 25 November 2026 determinations and proposed actions in 14 Section 301 investigations",
        url: "https://www.ustr.gov/about/policy-offices/press-office/press-releases/2026/november/ustr-makes-determinations-and-proposes-actions-14-section-301-investigations-relating-structural",
      },
      {
        label: "USTR — India-specific notice of determination and request for comments (PDF; Dockets USTR-2026-0731 and USTR-2026-0741)",
        url: "https://ustr.gov/sites/default/files/files/Press/Releases/2026/India%20FRN.pdf",
      },
      {
        label: "USTR — Section 301 investigation page with economy-specific notices and reports",
        url: "https://ustr.gov/trade-topics/enforcement/section-301-investigations/section-301-structural-excess-capacity-and-production-manufacturing-sectors",
      },
      {
        label: "USTR — India report supporting the Section 301 determination",
        url: "https://ustr.gov/sites/default/files/files/Press/Releases/2026/USTR%20Report%20Sec.%20301%20Investigation%20Acts%20Policies%20Practices%20INDIA%20relating%20to%20Struc%20Excess%20Cap%20and%20Prod%20in%20Mfr%20Sectors.pdf",
      },
      {
        label: "U.S. Code — 19 U.S.C. § 2411, Actions by United States Trade Representative",
        url: "https://uscode.house.gov/us/usc/119-120/t19/s2411/",
      },
      {
        label: "USTR — Official portal for written comments and hearing requests",
        url: "https://comments.ustr.gov/s/",
      },
      {
        label: "GTI related guide — Export Compliance Checklist for New Exporters",
        url: "https://www.globaltradeintell.com/insights/export-compliance-checklist",
      },
      {
        label: "GTI service — Trade Compliance & Documentation",
        url: "https://www.globaltradeintell.com/services",
      },
    ],
  },

  {
    slug: "verify-overseas-buyer-before-exporting",
    image: complianceChecklistImg,
    imageAvif: complianceChecklistAvif,
    imageWebp: complianceChecklistWebp,
    imageAlt: "Export compliance checklist with pen and coffee under warm lamp light",
    title: "Before You Ship: 7 Checks to Verify an Overseas Buyer",
    excerpt: "A new export enquiry is only the starting point. Use seven evidence-led checks to confirm the buyer's legal identity, ownership, operating footprint, transaction profile and payment capacity before you commit production or ship goods.",
    category: "Compliance",
    date: "Nov 30, 2026",
    dateISO: "2026-11-30",
    dateModifiedISO: "2026-11-30",
    autoPublished: true,
    readTime: "5 min",
    seoTitle: "How to Verify an Overseas Buyer Before Exporting | GTI",
    seoDescription: "Use seven practical checks to verify a foreign buyer, assess ownership, screen relevant sanctions and reduce payment risk before accepting an export order.",
    searchKeywords: [
      "how to verify an overseas buyer",
      "foreign buyer due diligence",
      "export buyer verification checklist",
      "international buyer KYC checks",
      "sanctions screening for exporters",
      "overseas buyer credit risk",
    ],
    byline: "Global Trade Intell Research Desk",
    content: [],
    sections: [
      {
        id: "verify-overseas-buyer-legal-identity",
        heading: "1. Verify the buyer's legal identity",
        paragraphs: [
          "A signed purchase order and a polished website do not establish that an overseas buyer is genuine or creditworthy. Before committing production, shipment or open-account terms, verify the legal entity and the transaction. This is a general commercial checklist, not a substitute for product-specific export-control, sanctions or local-law advice.",
          "Request the buyer’s full registered name, company number, jurisdiction, registered and operating addresses, tax or VAT number where applicable, website, corporate email and authorised signatory. Record the payer’s bank-account name, product, quantity, destination, end-user, intended end-use and intermediaries. Match details across the enquiry, purchase order, contract, shipping instructions and payment documents."
        ]
      },
      {
        id: "verify-company-registry-beneficial-ownership",
        heading: "2. Check the registry and trace ownership",
        paragraphs: [
          "Search the official company registry. Check active status, filing history, officers, address, accounts and beneficial-ownership information where available. FATF Recommendation 24 calls for adequate, accurate and up-to-date beneficial-ownership information, but public access differs by country. Treat registry data as a starting point: Companies House says information filed by companies is not verified by the registry."
        ]
      },
      {
        id: "corroborate-overseas-buyer-operations",
        heading: "3. Corroborate the operating footprint",
        paragraphs: [
          "Corroborate the buyer’s operations independently. Check its corporate domain and email, call a number obtained independently, and compare its stated business with its products, facilities, staff, licences and import capability. Seek trade references and, where appropriate, a bank reference or independent credit report. Trade.gov identifies sparse information and mismatched email domains as possible warning signs; one indicator alone does not prove fraud."
        ]
      },
      {
        id: "screen-buyer-sanctions-goods-destination",
        heading: "4. Screen the parties, goods and route",
        paragraphs: [
          "Screen the buyer, parent, beneficial owners and relevant transaction parties—including end-user, intermediaries, banks and freight parties—against lists applicable to the transaction. Assess the goods, destination, end-use and route too. The UN Consolidated List covers UN Security Council measures, not every national or regional restriction. OFAC lists and U.S. BIS rules have their own jurisdictional scope. A name alert is not automatically a confirmed match: compare identifiers and escalate unresolved similarities."
        ]
      },
      {
        id: "test-export-order-red-flags",
        heading: "5. Test whether the order makes commercial sense",
        paragraphs: [
          "Investigate unusual quantities, specifications inconsistent with the buyer’s business, unexplained third-country routing, refusal to identify the end-user, unrelated payers, personal bank accounts, sudden bank-detail changes or requests to misstate origin or value. For transactions subject to the U.S. Export Administration Regulations, BIS guidance says relevant red flags should be investigated, not ignored."
        ]
      },
      {
        id: "assess-overseas-buyer-credit-risk",
        heading: "6. Assess payment capacity and exposure",
        paragraphs: [
          "Assess payment capacity using available financial statements, credit information, trade references and credit insurance. Set a first-order exposure limit and choose payment terms proportionate to the evidence and risk. A registry entry or clear sanctions-list search does not establish creditworthiness or guarantee payment."
        ]
      },
      {
        id: "document-and-refresh-buyer-due-diligence",
        heading: "7. Record the decision and refresh checks",
        paragraphs: [
          "Keep an evidence file recording checks, sources, dates, gaps, decision-maker and approved limits. Refresh checks before shipment and when ownership, payer, destination, route or end-user changes. Pause and escalate material inconsistencies or possible sanctions matches. GTI’s Buyer Verification & Commercial Due Diligence service can help assemble and assess a documented counterparty review before a commercial commitment."
        ]
      }
    ],
    faqs: [
      {
        question: "What information should I request from a new overseas buyer?",
        answer: "Start with the buyer’s full legal name, company registration number and jurisdiction, registered and operating addresses, authorised signatory, corporate contact details, proposed payer, product and quantity, destination, end-user, intended end-use and any intermediaries. The exact documents depend on the country, product and transaction risk."
      },
      {
        question: "Does an active company-registry entry prove that a buyer is genuine and creditworthy?",
        answer: "No. A registry can help confirm that a legal entity is recorded and show filed information, but it does not by itself prove current operations, beneficial ownership, purchasing authority or ability to pay. Some registries expressly state that they do not verify the accuracy of company-submitted information."
      },
      {
        question: "Which sanctions lists should exporters screen?",
        answer: "Screen against the lists and restrictions applicable to the exporter, goods, destination, parties, route and any relevant financial or jurisdictional nexus. The UN Consolidated List covers UN Security Council measures; national and regional lists, such as OFAC lists, have separate scope. A single list is not a universal clearance."
      },
      {
        question: "Does a clean sanctions search mean it is safe to ship?",
        answer: "No. Sanctions screening is only one part of due diligence. You must also assess the buyer, ownership, end-user, end-use, product classification, destination, route, payment risk and any applicable export-control or licensing requirements."
      },
      {
        question: "When should buyer checks be repeated?",
        answer: "Refresh checks before shipment and when there is a material change in ownership, payer, end-user, destination, routing, product or transaction structure. For ongoing accounts, set a risk-based review cycle and retain dated evidence of each review."
      }
    ],
    sources: [
      {
        label: "U.S. International Trade Administration — Company and Partner Risk",
        url: "https://www.trade.gov/company-and-partner-risk"
      },
      {
        label: "U.S. International Trade Administration — Commercial Service Tips on Background Checks",
        url: "https://www.trade.gov/feature-article/commercial-service-tips-background-checks"
      },
      {
        label: "Financial Action Task Force — Guidance on Beneficial Ownership of Legal Persons (Recommendation 24, 10 March 2023)",
        url: "https://www.fatf-gafi.org/en/publications/Fatfrecommendations/Guidance-Beneficial-Ownership-Legal-Persons.html"
      },
      {
        label: "Companies House — Official disclaimer on company-register information and verification",
        url: "https://resources.companieshouse.gov.uk/disclaimer.shtml"
      },
      {
        label: "United Nations Security Council — Consolidated List (current version updated 20 November 2026)",
        url: "https://main.un.org/securitycouncil/en/content/un-sc-consolidated-list"
      },
      {
        label: "U.S. Treasury OFAC — Sanctions List Service",
        url: "https://ofac.treasury.gov/sanctions-list-service"
      },
      {
        label: "U.S. Bureau of Industry and Security — Export Administration Regulations, Part 732 and Supplement No. 3: Know Your Customer Guidance and Red Flags (current through 29 November 2026)",
        url: "https://media.bis.gov/regulations/ear/732"
      },
      {
        label: "GTI related guide — Export Compliance Checklist for New Exporters",
        url: "https://www.globaltradeintell.com/insights/export-compliance-checklist"
      },
      {
        label: "GTI service — Buyer Verification & Commercial Due Diligence",
        url: "https://www.globaltradeintell.com/services"
      }
    ],
  },
,
  {
    "slug": "canada-canned-vegetable-final-safeguard-2026",
    "image": "complianceChecklistImg",
    "imageAvif": "complianceChecklistAvif",
    "imageWebp": "complianceChecklistWebp",
    "imageAlt": "Export compliance checklist with pen and coffee under warm lamp light",
    "title": "Canada’s Canned Vegetable Safeguard Starts 1 December: What Importers Must Check",
    "excerpt": "Canada replaces its provisional measure with a final tariff-rate quota on specified canned vegetables from 1 December 2026. Indian-origin products are not on the listed country exemptions, making product scope, origin and shipment-specific permits important.",
    "category": "Compliance",
    "date": "Nov 30, 2026",
    "dateISO": "2026-11-30",
    "dateModifiedISO": "2026-11-30",
    "autoPublished": true,
    "byline": "Global Trade Intell Research Desk",
    "content": [],
    "readTime": "6 min",
    "seoTitle": "Canada Canned Vegetable Safeguard 2026: Import Permit & 50% Surtax | GTI",
    "seoDescription": "Understand Canada’s final canned-vegetable safeguard from 1 December 2026: covered products, quota volumes, country exclusions, shipment-specific permits and above-quota surtax.",
    "searchKeywords": [
      "Canada canned vegetable safeguard 2026",
      "Canada canned vegetables import permit",
      "Canada tariff rate quota canned vegetables",
      "Indian canned vegetable exports to Canada",
      "Canada 50 percent canned vegetable surtax"
    ],
    "sections": [
      {
        "id": "canada-scope",
        "heading": "What changes in Canada from 1 December 2026?",
        "paragraphs": [
          "Canada’s provisional safeguard on certain canned vegetables is replaced by a final safeguard measure from 1 December 2026. The measure is administered as a tariff-rate quota (TRQ) under the Certain Canned Vegetable Goods Surtax Order and CBSA Customs Notice 26-30. It applies only to specified tariff classifications and listed canned products, not to every vegetable or every processed-food shipment.",
          "Covered categories include canned corn, peas, green beans, wax beans, mixes of peas and carrots, mixed vegetables, specified white, black, red and pinto beans, and canned chickpeas. The order applies whether goods are prepared, blanched, cooked, seasoned or packed for retail, food-service or industrial use. Glass jars are excluded; the safeguard concerns listed products packaged in metal cans. Fresh, dried and frozen vegetables and certain substantially transformed products such as purées and pastes are outside the described scope."
        ]
      },
      {
        "id": "canada-quota",
        "heading": "Quota volumes and above-quota surtax",
        "paragraphs": [
          "For the first quota year, 1 December 2026 to 30 November 2027, the in-quota volume is 13 million kilograms. Imports within the available quota are not subject to the safeguard surtax when supported by a valid shipment-specific import permit. Imports without a valid permit, or above the available subperiod quantity, face a 50% surtax in Year 1. The rate falls to 45% in Year 2 and 40% in Year 3; the measure ends on 17 June 2029.",
          "The quota includes country-specific reserves for the United States, the European Union and Thailand, plus a global pool for other countries subject to the measure. India is not included in Appendix B’s developing-country and territory list in Customs Notice 26-30. Indian-origin products within the specified product scope should not assume a developing-country exclusion."
        ]
      },
      {
        "id": "canada-permit",
        "heading": "Why the Canadian importer’s permit is critical",
        "paragraphs": [
          "Global Affairs Canada administers shipment-specific import permits on a first-come, first-served basis through its New Export Import Control System (NEICS). The applicant must meet the Canadian-resident eligibility requirement. A valid permit must cover the correct importer of record, commodity, quantity and quota subperiod. The permit is not a document that the exporter can issue itself.",
          "Without a valid shipment-specific permit, covered goods are treated as outside the quota and the applicable surtax is payable. A general import permit may still allow importation, but it does not remove the above-quota surtax. Canadian importers should monitor quota utilization before booking or dispatching a shipment and coordinate permit details with their broker."
        ]
      },
      {
        "id": "canada-actions",
        "heading": "Practical checks for Indian exporters and Canadian buyers",
        "paragraphs": [
          "Before confirming an order, match the product’s ingredients, processing, packaging and Canadian tariff classification against the Surtax Order. Confirm country of origin under Canada’s applicable rules; routing goods through a third country does not by itself change origin. Ask the Canadian importer to confirm the quota pool, permit number, quantity and validity before dispatch.",
          "Review contracts to clarify who bears the surtax if a permit is unavailable or quota is exhausted. Retain product specifications, manufacturing records, invoices, packing lists, purchase orders and bills of lading to substantiate classification, origin and permit claims. GTI’s trade-compliance and documentation advisory can help organise these checks before a Canadian order is committed."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Does Canada’s final safeguard apply to all canned vegetables?",
        "answer": "No. It covers specified canned corn, peas, green beans, wax beans, vegetable mixes, certain beans and chickpeas under listed Canadian tariff classifications. Glass-jar products and several other product forms are excluded."
      },
      {
        "question": "Are Indian-origin canned vegetables exempt as developing-country goods?",
        "answer": "India is not included in Appendix B’s developing-country and territory list in CBSA Customs Notice 26-30. Indian-origin products within the specified scope should not assume that exemption applies."
      },
      {
        "question": "What is the first-year above-quota surtax?",
        "answer": "The first-year rate is 50% of value for duty for covered goods outside the available quota. The rate is 45% in Year 2 and 40% in Year 3."
      },
      {
        "question": "Who obtains the shipment-specific import permit?",
        "answer": "The eligible Canadian-resident importer applies to Global Affairs Canada through NEICS. The exporter should coordinate with the importer and broker but cannot substitute its own export documents for the Canadian permit."
      }
    ],
    "sources": [
      {
        "label": "CBSA Customs Notice 26-30 — Final safeguard measure on certain canned vegetable goods (28 November 2026)",
        "url": "https://www.cbsa.gc.ca/publications/cn-ad/cn26-30-eng.html"
      },
      {
        "label": "Global Affairs Canada — Notice to Importers No. 1171: Certain Canned Vegetables (27 November 2026)",
        "url": "https://www.international.gc.ca/trade-commerce/controls-controles/notices-avis/1171.aspx?lang=eng"
      },
      {
        "label": "Department of Finance Canada — Final safeguard measure on canned vegetable imports",
        "url": "https://www.canada.ca/en/department-finance/news/2026/11/canada-moves-forward-with-final-safeguard-measure-on-canned-vegetables-imports-to-protect-canadian-producers.html"
      },
      {
        "label": "GTI related Insight — Export Compliance Checklist for New Exporters",
        "url": "https://www.globaltradeintell.com/insights/export-compliance-checklist"
      },
      {
        "label": "GTI services — Trade compliance and documentation advisory",
        "url": "https://www.globaltradeintell.com/services"
      }
    ]
  },
  {
    "slug": "canada-indonesia-cepa-tariff-preferences-2026",
    "image": "emergingMarketsImg",
    "imageAvif": "emergingMarketsAvif",
    "imageWebp": "emergingMarketsWebp",
    "imageAlt": "Sunlit desk with a world map marked with pins, notebook and coffee",
    "title": "Canada–Indonesia CEPA Takes Effect: Tariff Preferences and Origin Checks from 1 December",
    "excerpt": "The Canada–Indonesia CEPA enters into force on 1 December 2026. Eligible Indonesian-origin goods can receive Indonesia Tariff treatment in Canada, but the benefit depends on product-specific tariff staging and rules of origin.",
    "category": "Market Trends",
    "date": "Nov 30, 2026",
    "dateISO": "2026-11-30",
    "dateModifiedISO": "2026-11-30",
    "autoPublished": true,
    "byline": "Global Trade Intell Research Desk",
    "content": [],
    "readTime": "5 min",
    "seoTitle": "Canada–Indonesia CEPA 2026: Tariff Preferences & Rules of Origin | GTI",
    "seoDescription": "Canada–Indonesia CEPA takes effect on 1 December 2026. Learn how IDT tariff treatment, product-specific rules of origin and staged tariff cuts affect exporters and importers.",
    "searchKeywords": [
      "Canada Indonesia CEPA 2026",
      "Indonesia Tariff IDT Canada",
      "Canada Indonesia tariff preferences",
      "Canada Indonesia rules of origin",
      "Canadian import tariff Indonesia December 2026"
    ],
    "sections": [
      {
        "id": "cepa-entry",
        "heading": "What changes on 1 December 2026?",
        "paragraphs": [
          "The Canada–Indonesia Comprehensive Economic Partnership Agreement (CEPA) enters into force for Indonesia on 1 December 2026. CBSA Customs Notice 26-29 confirms that eligible Indonesian-origin goods imported into Canada may receive Indonesia Tariff treatment, identified in Canada’s Customs Tariff by code 36 (IDT). The updated 2026 tariff schedules include IDT treatment across tariff items in Chapters 1 to 99.",
          "The agreement establishes preferential market-access commitments for goods, alongside chapters on rules of origin, customs procedures, trade facilitation, sanitary and phytosanitary measures, technical barriers to trade and other commercial matters. The start date does not mean every Indonesian product becomes duty-free immediately. The rate must be checked against the Canadian tariff schedule and staging category for the relevant tariff item."
        ]
      },
      {
        "id": "cepa-staging-origin",
        "heading": "Not every tariff line receives the same reduction",
        "paragraphs": [
          "The CEPA tariff commitments use different staging categories. Some eligible goods are scheduled to become duty-free when the agreement enters into force; others follow staged reductions over five or ten years. The agreement also contains product-specific rules and a different reduction formula for certain tariff lines. Exporters should not rely on a general headline about tariff elimination without checking the exact Canadian tariff item and its schedule.",
          "A product must qualify as originating under Chapter 3 and the applicable product-specific rule in Annex 3-B. The agreement includes origin procedures and minimum data elements for a declaration of origin. Simply shipping goods through Indonesia, or carrying out a minor operation there, does not by itself make a product Indonesian-origin. Producers should retain material, production and supplier records supporting the origin claim."
        ]
      },
      {
        "id": "cepa-business-impact",
        "heading": "Implications for Indonesian suppliers and Canadian buyers",
        "paragraphs": [
          "Indonesian exporters should identify their principal Canadian tariff lines, compare the IDT rate with the ordinary MFN rate, check the relevant staging category and review the product-specific origin test before quoting on a preferential basis. Canadian importers should ensure the customs declaration uses the correct tariff treatment code and that origin information and supporting records are available if CBSA requests verification.",
          "For Indian exporters competing in Canada against Indonesian suppliers, the agreement creates a reason to recheck product-level price competitiveness. The size of any preference depends on the product, the tariff schedule and whether Indonesian goods meet the origin rule. It does not automatically make Indonesian products cheaper in every sector or remove non-tariff, quality, logistics or buyer-qualification requirements."
        ]
      },
      {
        "id": "cepa-action",
        "heading": "A practical checklist before claiming CEPA treatment",
        "paragraphs": [
          "Map the product to the Canadian tariff item; read the IDT rate and staging category; identify the product-specific origin rule; calculate qualifying value or tariff-shift tests where relevant; obtain the required origin declaration information; and align the commercial invoice, packing list, transport records and customs entry. Where classification, origin or customs value is uncertain, CBSA indicates that importers may request a ruling.",
          "GTI’s market-entry and trade-compliance advisory can help businesses organise product-level tariff comparisons, origin evidence and importer-side questions. A tariff preference should be treated as a conditional benefit supported by evidence, not as an automatic result of the country of dispatch."
        ]
      }
    ],
    "faqs": [
      {
        "question": "When does the Canada–Indonesia CEPA enter into force?",
        "answer": "The agreement enters into force for Indonesia on 1 December 2026. CBSA confirms eligible Indonesian-origin goods may receive Indonesia Tariff (IDT) treatment from that date."
      },
      {
        "question": "Will all Indonesian goods become duty-free on 1 December?",
        "answer": "No. The tariff schedules contain different staging categories. Some tariff lines become duty-free on entry into force, while others are reduced over five or ten years or follow other stated staging."
      },
      {
        "question": "Does shipment through Indonesia establish Indonesian origin?",
        "answer": "No. The product must satisfy the CEPA rules of origin and any product-specific rule. Mere transshipment or a minor operation is not enough to establish preferential origin."
      },
      {
        "question": "What should a Canadian importer check?",
        "answer": "Check the Canadian tariff item, IDT rate and staging category, confirm the goods meet the origin rule, use the correct tariff treatment code and retain supporting origin records."
      }
    ],
    "sources": [
      {
        "label": "CBSA Customs Notice 26-29 — Indonesia Tariff treatment effective 1 December 2026",
        "url": "https://www.cbsa.gc.ca/publications/cn-ad/cn26-29-eng.html"
      },
      {
        "label": "Global Affairs Canada — Canada–Indonesia CEPA: current status and agreement information",
        "url": "https://www.international.gc.ca/trade-commerce/trade-agreements-accords-commerciaux/agr-acc/indonesia-indonesie/cepa-apeg/index.aspx?lang=eng"
      },
      {
        "label": "Global Affairs Canada — Full text of the Canada–Indonesia CEPA, including tariff schedules and rules of origin",
        "url": "https://www.international.gc.ca/trade-commerce/trade-agreements-accords-commerciaux/agr-acc/indonesia-indonesie/cepa-apeg/text-texte.aspx?lang=eng"
      },
      {
        "label": "GTI related Insight — ASEAN Free Trade Agreements: Opportunities for Exporters",
        "url": "https://www.globaltradeintell.com/insights/asean-free-trade-agreements"
      },
      {
        "label": "GTI services — Export market-entry and trade-compliance advisory",
        "url": "https://www.globaltradeintell.com/services"
      }
    ]
  },
  {
    "slug": "us-section-301-brazil-sugar-aircraft-proposal-2026",
    "image": "euRegulationsImg",
    "imageAvif": "euRegulationsAvif",
    "imageWebp": "euRegulationsWebp",
    "imageAlt": "Trade-policy documents beside a small blue flag on a desk",
    "title": "U.S. Section 301 Brazil Proposal: What Sugar Exporters and Aircraft Suppliers Should Watch",
    "excerpt": "USTR has proposed changes to its existing Section 301 action on Brazil, including a specific tariff on certain sugar imports and a proposed 10% duty on finished aircraft from Brazil. Neither proposed change is yet an enacted new duty.",
    "category": "Trade Policy",
    "date": "Nov 30, 2026",
    "dateISO": "2026-11-30",
    "dateModifiedISO": "2026-11-30",
    "autoPublished": true,
    "byline": "Global Trade Intell Research Desk",
    "content": [],
    "readTime": "5 min",
    "seoTitle": "U.S. Section 301 Brazil Proposal 2026: Sugar and Aircraft Tariffs | GTI",
    "seoDescription": "USTR’s Brazil Section 301 proposal would change treatment of certain sugar and finished aircraft. See the consultation deadlines and implications for other sugar suppliers.",
    "searchKeywords": [
      "U.S. Section 301 Brazil proposal 2026",
      "U.S. proposed sugar tariff Brazil",
      "out of quota sugar tariff United States",
      "USTR Brazil aircraft tariff proposal",
      "Section 301 Brazil comments December 2026",
      "Indian sugar exports to United States tariff"
    ],
    "sections": [
      {
        "id": "brazil-301-status",
        "heading": "A separate Brazil proceeding—not the 14-economy proposal",
        "paragraphs": [
          "On 25 November 2026, the Office of the United States Trade Representative (USTR) invited comments on proposed modifications to the existing Section 301 action concerning Brazil. The proposal is separate from USTR’s 25 November determinations covering 14 economies, including India, discussed in GTI’s separate Section 301 article. The Brazil proceeding concerns a different investigation and specific product changes.",
          "The United States already imposed a 25% Section 301 tariff on certain Brazilian goods in July 2026. The new notice does not make the proposed sugar and aircraft changes effective immediately. It opens a public consultation and hearing process. Businesses should distinguish the existing measure on specified Brazilian goods from the further modifications that remain under consideration."
        ]
      },
      {
        "id": "brazil-301-proposed-products",
        "heading": "What USTR is proposing for sugar and finished aircraft",
        "paragraphs": [
          "For certain raw and refined sugar products, USTR proposes an additional specific tariff in place of the existing ad valorem treatment in the Brazil action. USTR also proposes increasing the out-of-quota sugar tariff on a nondiscriminatory basis. It says this is intended to prevent Brazilian sugar from being displaced into other supplier markets and then re-entering the United States through other sugar-producing countries. This creates potential exposure for sugar suppliers beyond Brazil, including suppliers from countries such as India, depending on the final product scope and measure.",
          "For finished aircraft from Brazil, USTR proposes ending the existing exemption and applying an additional 10% ad valorem duty. The proposal is about finished aircraft from Brazil; it should not be described as a currently payable additional tariff on all aircraft."
        ]
      },
      {
        "id": "brazil-301-deadlines",
        "heading": "Consultation deadlines and what businesses can do",
        "paragraphs": [
          "The Federal Register notice opened the comment period on 27 November 2026. Requests to appear at the hearing, accompanied by a summary of testimony, are due by 7 December 2026. Written comments are due by 30 December 2026. The public hearing is scheduled for 14 January 2027 and may continue on 15 January if necessary.",
          "Sugar exporters and U.S. importers should identify the relevant HTSUS lines, distinguish quota from out-of-quota entries, review origin and existing duties, and model the proposal separately from current landed cost. Businesses with evidence about supply availability, alternative sourcing, price effects or product requirements may consider submitting fact-based comments through the official USTR docket. Suppliers should not change quotations on the assumption that the proposal has already become law."
        ]
      },
      {
        "id": "brazil-301-india-implications",
        "heading": "Implications for Indian suppliers",
        "paragraphs": [
          "The nondiscriminatory element is the key point for non-Brazilian sugar exporters: the proposal contemplates a broader out-of-quota sugar measure to limit backfilling by other suppliers. The precise rate, tariff lines and final scope must be checked in the final action if adopted; the announcement does not establish a new duty currently applicable to Indian sugar.",
          "Indian exporters should monitor USTR’s docket, consult U.S. buyers and customs advisers, and prepare product-level evidence rather than infer that all sugar exports will be treated identically. GTI’s trade-compliance advisory can support a preliminary tariff-exposure and origin-documentation review. The existing U.S. Section 301 article on India and 13 other economies is related background but covers a separate proceeding."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Are the proposed Brazil sugar and aircraft duties already in force?",
        "answer": "No. USTR has invited comments on proposed modifications. The existing 25% duty on certain Brazilian goods is a separate measure imposed in July 2026; the new sugar and aircraft changes remain proposals."
      },
      {
        "question": "Could the proposed sugar measure affect suppliers outside Brazil?",
        "answer": "Potentially. USTR expressly proposes an out-of-quota sugar tariff on a nondiscriminatory basis to prevent backfilling through other supplier countries. Final product scope and rates would need to be checked if adopted."
      },
      {
        "question": "What are the key consultation dates?",
        "answer": "Requests to appear with a testimony summary are due 7 December 2026, written comments are due 30 December 2026, and the hearing is scheduled for 14 January 2027."
      },
      {
        "question": "Is this the same proposal that covers India and 13 other economies?",
        "answer": "No. The Brazil proposal modifies a separate existing Section 301 action and focuses on certain sugar and finished aircraft. The 14-economy proceeding is a different investigation and is covered in another GTI Insight."
      }
    ],
    "sources": [
      {
        "label": "USTR — Proposed modifications to the Section 301 action regarding Brazil (25 November 2026)",
        "url": "https://www.ustr.gov/about/policy-offices/press-office/press-releases/2026/november/ustr-invites-public-comment-proposed-modifications-section-301-action-regarding-brazils-unreasonable"
      },
      {
        "label": "Federal Register — Request for comments concerning proposed modification of Section 301 action on Brazil, FR Doc. 2026-24231 (30 November 2026)",
        "url": "https://www.govinfo.gov/content/pkg/FR-2026-11-30/html/2026-24231.htm"
      },
      {
        "label": "USTR — Official Brazil Section 301 proposed modification notice (PDF)",
        "url": "https://ustr.gov/sites/default/files/files/Press/Releases/2026/Brazil%20301%20Modification%20FRN.pdf"
      },
      {
        "label": "GTI related Insight — U.S. Section 301 Proposals: India and 13 Other Economies",
        "url": "https://www.globaltradeintell.com/insights/us-section-301-proposed-tariffs-india-14-economies-2026"
      },
      {
        "label": "GTI services — Trade compliance and tariff-exposure advisory",
        "url": "https://www.globaltradeintell.com/services"
      }
    ]
  },
  {
    "slug": "japan-antidumping-duties-steel-bpa-potassium-hydroxide-2026",
    "image": "euRegulationsImg",
    "imageAvif": "euRegulationsAvif",
    "imageWebp": "euRegulationsWebp",
    "imageAlt": "Trade-policy documents beside a small blue flag on a desk",
    "title": "Japan’s December 2026 Anti-Dumping Measures: Steel, BPA and Potassium Hydroxide",
    "excerpt": "Japan has enacted definitive trade-remedy measures on specified galvanized steel and Bisphenol A, and decided to extend duties on potassium hydroxide from Korea and China. Importers should check origin, product scope and exporter-specific rates before December shipments.",
    "category": "Trade Policy",
    "date": "Nov 30, 2026",
    "dateISO": "2026-11-30",
    "dateModifiedISO": "2026-11-30",
    "autoPublished": true,
    "byline": "Global Trade Intell Research Desk",
    "content": [],
    "readTime": "6 min",
    "seoTitle": "Japan Anti-Dumping Duties December 2026: Steel, BPA and KOH | GTI",
    "seoDescription": "Japan’s 27 November trade-remedy decisions cover galvanized steel from Korea and China, BPA from Korea and Taiwan, and extended potassium hydroxide duties. Check scope and rates.",
    "searchKeywords": [
      "Japan anti dumping duties December 2026",
      "Japan galvanized steel anti dumping Korea China",
      "Japan BPA anti dumping Korea Taiwan",
      "Japan potassium hydroxide anti dumping duty",
      "Japan trade remedies December 3 2026",
      "Japanese import duties steel chemicals"
    ],
    "sections": [
      {
        "id": "japan-remedy-overview",
        "heading": "Three trade-remedy decisions announced on 27 November",
        "paragraphs": [
          "Japan’s Ministry of Finance announced three trade-remedy decisions on 27 November 2026. They concern hot-dipped galvanized steel coil, sheet and strip from Korea and China; Bisphenol A (BPA) from Korea and Taiwan; and an extension of existing anti-dumping duties on potassium hydroxide from Korea and China. These are origin-specific measures, not duties on the same products from every country.",
          "The steel and BPA Cabinet Orders are scheduled for publication on 2 December, with duties applying from 3 December 2026 through 2 December 2031. For potassium hydroxide, the Ministry says the Cabinet Order will be published on 2 December and the taxable period extended until 1 December 2031. Importers should check the published order for exact transition details."
        ]
      },
      {
        "id": "japan-steel-bpa",
        "heading": "Galvanized steel and BPA: product and origin scope",
        "paragraphs": [
          "The definitive anti-dumping duties on hot-dipped galvanized steel apply to specified coil, sheet and strip originating in Korea and China, excluding Hong Kong and Macau. The rates remain the same as the provisional rates and range from 29.2% to 55.3%, depending on the exporter. The product is described as steel with a hot-dip galvanized surface, used in construction materials, guardrails, housing, fences and electrical-appliance components.",
          "The BPA measure applies to the specified chemical originating in Korea and Taiwan. The Ministry states that exporter rates range from 2.4% to 8.7%; products of LG Chem, Ltd. are excluded. BPA is used as a raw material in polycarbonate and epoxy resin production. Importers should use actual producer/exporter and origin data to identify the applicable rate."
        ]
      },
      {
        "id": "japan-koh",
        "heading": "Potassium hydroxide: extension of existing duties",
        "paragraphs": [
          "Japan has decided to extend the taxable period for anti-dumping duties on potassium hydroxide originating in Korea and China. The stated rates are 49.5% for Korea and 73.7% for China, excluding Hong Kong and Macau. The Ministry explains that a review found a risk that dumping and injury would continue or recur if the measures expired.",
          "The KOH decision is not a new duty on Indian-origin potassium hydroxide. It extends a country-specific measure. Because the Ministry’s announcement says the Cabinet Order will be published on 2 December, importers should confirm the final order’s effective and transition provisions before clearing shipments close to the changeover."
        ]
      },
      {
        "id": "japan-business-actions",
        "heading": "What Japanese importers and alternative suppliers should check",
        "paragraphs": [
          "Importers should map each shipment to the product description in the Japanese order, confirm country of origin and producer identity, and check the exporter-specific rate and exclusions. Commercial invoices, manufacturer certificates, technical specifications and origin records should be consistent. A product’s shipment route does not by itself change its country of origin for anti-dumping purposes.",
          "Suppliers from India and other unaffected origins may assess whether Japanese buyers are reviewing alternative sources. That is a potential sourcing opportunity, not an assurance of demand or preferential treatment. Specifications, quality approvals, delivery capability, ordinary customs duties and customer qualification remain relevant. GTI can help organise a preliminary market and trade-compliance review for exporters assessing Japan."
        ]
      }
    ],
    "faqs": [
      {
        "question": "When do Japan’s new galvanized-steel and BPA duties begin?",
        "answer": "The Ministry says the Cabinet Orders are to be published on 2 December 2026 and the duties apply from 3 December 2026 through 2 December 2031."
      },
      {
        "question": "What are the stated duty ranges for galvanized steel and BPA?",
        "answer": "Galvanized-steel duties range from 29.2% to 55.3%, depending on exporter. BPA duties range from 2.4% to 8.7%; products of LG Chem, Ltd. are excluded from the stated BPA measure."
      },
      {
        "question": "What is changing for potassium hydroxide?",
        "answer": "Japan has decided to extend existing anti-dumping duties on KOH from Korea and China. The stated rates are 49.5% and 73.7%, respectively, with the taxable period extended until 1 December 2031. Check the final order for transition details."
      },
      {
        "question": "Do these measures apply to Indian-origin products?",
        "answer": "The announced measures are origin-specific to Korea, China and Taiwan as stated for each product. Indian-origin products are not named as covered origins in these decisions, but classification, origin and other applicable Japanese measures should still be checked."
      }
    ],
    "sources": [
      {
        "label": "Japan Ministry of Finance — Definitive anti-dumping duties on hot-dipped galvanized steel from Korea and China (27 November 2026)",
        "url": "https://www.mof.go.jp/english/policy/customs_tariff/traderemedy/20261127-1_e.html"
      },
      {
        "label": "Japan Ministry of Finance — Anti-dumping duties on Bisphenol A from Korea and Taiwan (27 November 2026)",
        "url": "https://www.mof.go.jp/english/policy/customs_tariff/traderemedy/20261127-2_e.html"
      },
      {
        "label": "Japan Ministry of Finance — Extension of anti-dumping duties on potassium hydroxide from Korea and China (27 November 2026)",
        "url": "https://www.mof.go.jp/english/policy/customs_tariff/traderemedy/20261127-3_e.html"
      },
      {
        "label": "Japan Ministry of Finance — Anti-Dumping Duty overview",
        "url": "https://www.mof.go.jp/english/policy/customs_tariff/traderemedy/anti-dumping-duty.htm"
      },
      {
        "label": "GTI related Insight — EU Trade Defence: What Indian Steel and PVDF Exporters Need to Know",
        "url": "https://www.globaltradeintell.com/insights/eu-trade-defence-indian-steel-pvdf-exports-2026"
      },
      {
        "label": "GTI services — International trade and market-entry advisory",
        "url": "https://www.globaltradeintell.com/services"
      }
    ]
  },
  {
    "slug": "india-silver-customs-tariff-value-november-2026",
    "image": "complianceChecklistImg",
    "imageAvif": "complianceChecklistAvif",
    "imageWebp": "complianceChecklistWebp",
    "imageAlt": "Export compliance checklist with pen and coffee under warm lamp light",
    "title": "India Revises Notified Silver Customs Tariff Value to USD 1,293 per kg",
    "excerpt": "CBIC Notification No. 97/2026-Customs (N.T.) revises the notified tariff value for specified silver categories to USD 1,293 per kilogram with effect from 27 November 2026. Importers should distinguish this customs valuation reference from the market price and the customs duty rate.",
    "category": "Compliance",
    "date": "Nov 30, 2026",
    "dateISO": "2026-11-30",
    "dateModifiedISO": "2026-11-30",
    "autoPublished": true,
    "byline": "Global Trade Intell Research Desk",
    "content": [],
    "readTime": "5 min",
    "seoTitle": "India Silver Customs Tariff Value 2026: USD 1,293/kg from 27 November | GTI",
    "seoDescription": "CBIC Notification 97/2026 revises notified customs tariff values for specified silver categories to USD 1,293/kg from 27 November 2026. See scope and importer checks.",
    "searchKeywords": [
      "India silver tariff value November 2026",
      "CBIC Notification 97/2026 Customs NT",
      "silver customs tariff value 1293 per kg",
      "India silver import valuation 27 November 2026",
      "customs tariff value silver India"
    ],
    "sections": [
      {
        "id": "india-silver-notification",
        "heading": "What CBIC changed from 27 November 2026",
        "paragraphs": [
          "The Central Board of Indirect Taxes and Customs issued Notification No. 97/2026-Customs (N.T.) dated 26 November 2026 under Section 14(2) of the Customs Act, 1962. It replaces relevant tariff-value tables in Notification No. 36/2001-Customs (N.T.) and takes effect from 27 November 2026. For specified silver categories, the notified tariff value is USD 1,293 per kilogram.",
          "The preceding Notification No. 96/2026-Customs (N.T.), dated 23 November, had shown USD 1,496 per kilogram for the relevant silver entries. Notification No. 97 therefore changed the notified benchmark within a few days. The revised value also appears in entries referring to specified silver imports under the relevant benefit provisions."
        ]
      },
      {
        "id": "india-silver-scope",
        "heading": "Which silver categories are covered—and what is excluded?",
        "paragraphs": [
          "The Gazette tables cover specified silver in Chapter 71 or 98 where the stated notification benefit is availed, and specified silver under Chapter 71. The notification describes the covered forms and includes semi-manufactured silver falling under subheading 7106 92, subject to the stated conditions.",
          "It expressly says that silver in any form for the relevant entry does not include foreign-currency coins, jewellery made of silver or articles made of silver. Importers should not treat USD 1,293 per kilogram as a universal value for every product containing silver. The exact form, tariff heading, benefit claimed and exclusion language matter."
        ]
      },
      {
        "id": "india-silver-tariff-value",
        "heading": "A notified tariff value is not the market price or duty rate",
        "paragraphs": [
          "The notified tariff value is a customs valuation reference prescribed by the Board under Section 14(2) for the specified goods. It is not the spot or commercial market price of silver, and USD 1,293 per kilogram is not the customs duty rate. Duty liability still depends on the applicable tariff classification, exemption or concession and the rate in force for the import transaction.",
          "Importers should update valuation master data and customs-broker instructions for clearances from 27 November, verify whether the imported form falls within the notification’s description, and keep purchase contracts, invoices, assay or product specifications and classification records. For a shipment spanning a notification change, confirm the relevant date and customs accounting facts under the applicable rules."
        ]
      },
      {
        "id": "india-silver-import-checks",
        "heading": "Practical actions for silver importers and customs teams",
        "paragraphs": [
          "Review pending Bills of Entry and internal valuation templates; confirm that the correct tariff-value entry is used; check whether the goods are jewellery, articles, coins or covered silver forms; and ensure that the declared product description matches invoices and technical documents. Reconcile the notified benchmark with transaction documentation and assess the duty calculation separately.",
          "GTI’s import-compliance and documentation advisory can help importers review product descriptions, tariff classification, valuation inputs and supporting customs records. The notification is narrow and product-specific; it should not be generalised to silver jewellery or every silver-containing article."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is the notified tariff value for specified silver from 27 November 2026?",
        "answer": "CBIC Notification No. 97/2026-Customs (N.T.) specifies USD 1,293 per kilogram for covered silver categories with effect from 27 November 2026."
      },
      {
        "question": "Was the previous notified value different?",
        "answer": "Yes. Notification No. 96/2026-Customs (N.T.) dated 23 November showed USD 1,496 per kilogram for relevant silver entries. Notification No. 97 revised it to USD 1,293 from 27 November."
      },
      {
        "question": "Does the tariff value apply to silver jewellery?",
        "answer": "The relevant notification entry expressly excludes jewellery made of silver and articles made of silver. Importers must also check the exact form, heading and benefit entry."
      },
      {
        "question": "Is USD 1,293 per kilogram the import duty rate?",
        "answer": "No. It is a notified customs tariff value for specified silver categories, not a customs duty rate or the prevailing commercial market price."
      }
    ],
    "sources": [
      {
        "label": "Gazette of India — CBIC Notification No. 97/2026-Customs (N.T.), dated 26 November 2026",
        "url": "https://egazette.gov.in/WriteReadData/2026/278190.pdf"
      },
      {
        "label": "Gazette of India — CBIC Notification No. 96/2026-Customs (N.T.), dated 23 November 2026",
        "url": "https://egazette.gov.in/WriteReadData/2026/278152.pdf"
      },
      {
        "label": "CBIC — Customs Act, 1962, Section 14: Valuation of goods",
        "url": "https://taxinformation.cbic.gov.in/content-page/explore-act/1000028/1000002"
      },
      {
        "label": "GTI related Insight — Export Compliance Checklist for New Exporters",
        "url": "https://www.globaltradeintell.com/insights/export-compliance-checklist"
      },
      {
        "label": "GTI services — Import compliance and customs documentation advisory",
        "url": "https://www.globaltradeintell.com/services"
      }
    ]
  },
  {
    "slug": "new-zealand-high-value-goods-reporting-svi-2026",
    "image": "complianceChecklistImg",
    "imageAvif": "complianceChecklistAvif",
    "imageWebp": "complianceChecklistWebp",
    "imageAlt": "Export compliance checklist with pen and coffee under warm lamp light",
    "title": "New Zealand Extends NZD 10,000 Border Reporting to Precious Metals and Gemstones",
    "excerpt": "New Zealand Customs has clarified that qualifying precious metals, gemstones and other stored-value instruments are included in the NZD 10,000 border-reporting regime. The requirement can apply to unaccompanied shipments as well as goods carried by travellers.",
    "category": "Compliance",
    "date": "Nov 30, 2026",
    "dateISO": "2026-11-30",
    "dateModifiedISO": "2026-11-30",
    "autoPublished": true,
    "byline": "Global Trade Intell Research Desk",
    "content": [],
    "readTime": "5 min",
    "seoTitle": "New Zealand NZD 10,000 Border Reporting: Precious Metals & Gemstones | GTI",
    "seoDescription": "New Zealand Customs’ November 2026 notice extends NZD 10,000 reporting to specified stored-value instruments. Learn the covered goods, NZCS 337 process and 72-hour checks.",
    "searchKeywords": [
      "New Zealand high value goods reporting 2026",
      "NZD 10000 stored value instruments report",
      "New Zealand precious metals export declaration",
      "NZCS 337 gemstones reporting",
      "New Zealand unaccompanied shipment reporting 72 hours"
    ],
    "sections": [
      {
        "id": "nz-svi-reporting",
        "heading": "What New Zealand Customs clarified on 25 November",
        "paragraphs": [
          "New Zealand Customs announced on 25 November 2026 that the border-reporting regime for cash movements of NZD 10,000 or more also covers specified Stored Value Instruments (SVIs). The threshold is NZD 10,000 or the equivalent in another currency. Reporting can apply when qualifying items are brought into New Zealand, taken out, sent overseas as unaccompanied cargo or received from overseas.",
          "The notice is relevant to importers, exporters, bullion and gemstone traders, freight forwarders, customs brokers and logistics operators. It is a reporting obligation under New Zealand’s anti-money-laundering and countering-financing-of-terrorism framework. It sits alongside ordinary customs clearance, invoices, transport documents and any product-specific import or export controls."
        ]
      },
      {
        "id": "nz-svi-covered",
        "heading": "Which stored-value instruments are included?",
        "paragraphs": [
          "Customs lists precious metals including gold, silver, platinum, palladium, rhodium, osmium, iridium and ruthenium. Listed precious stones include diamonds, emeralds, rubies and sapphires. Other portable items that hold or represent value and can be redeemed for cash, such as vouchers and casino chips, can also be SVIs.",
          "The Customs guidance excludes credit cards, debit cards, jewellery and cryptocurrency from the SVI definition described in the notice. Exporters and importers should assess the actual item and its legal definition rather than assume every high-value article or precious-metal-containing product is covered. Jewellery, for example, is expressly excluded from the stated SVI list, although other customs or legal requirements may apply."
        ]
      },
      {
        "id": "nz-nzcs337-procedure",
        "heading": "How to report accompanied and unaccompanied movements",
        "paragraphs": [
          "The Border Cash and Stored Value Instruments Report is filed using form NZCS 337. Customs says the online Border Cash Report form is currently available for cash only, not for SVIs; the paper form can be used for both cash and SVIs. For accompanied movements, the report is presented to a Customs officer on arrival or before departure as applicable.",
          "For unaccompanied shipments, official guidance says reports should generally be lodged at least 72 hours before qualifying goods are sent out of New Zealand or received from overseas, subject to the legal circumstances described by Customs. The reporting responsibility rests with the person sending, receiving, importing or exporting the relevant cash or SVIs; brokers and freight forwarders should identify potential cases early and coordinate with clients."
        ]
      },
      {
        "id": "nz-svi-actions",
        "heading": "What exporters, importers and logistics providers should do",
        "paragraphs": [
          "Add an SVI screening question to booking and pre-shipment intake for bullion, precious-metal and gemstone cargo. Record the item description, quantity, declared value, currency equivalent, sender, recipient, route and whether the movement is accompanied or unaccompanied. Confirm who will complete NZCS 337 and whether the paper form and timing requirements have been satisfied before cargo acceptance or dispatch.",
          "Do not assume a normal customs entry or commercial invoice replaces the border report. Conversely, do not treat the SVI report as a substitute for ordinary customs declarations or licences. The Customs announcement did not state a separate future commencement date, so businesses should follow current official guidance and verify transaction-specific questions with New Zealand Customs. GTI can help review cross-border document flows and pre-shipment controls for high-value cargo."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is the New Zealand border-reporting threshold?",
        "answer": "A report is required for cash and qualifying stored-value instruments worth NZD 10,000 or more, or the foreign-currency equivalent, unless a legal exemption applies."
      },
      {
        "question": "Which precious metals and stones are listed as stored-value instruments?",
        "answer": "The Customs list includes gold, silver, platinum, palladium, rhodium, osmium, iridium and ruthenium, as well as diamonds, emeralds, rubies and sapphires."
      },
      {
        "question": "Are jewellery and cryptocurrency included?",
        "answer": "No. New Zealand Customs expressly excludes jewellery, credit cards, debit cards and cryptocurrency from the SVI definition described in its guidance."
      },
      {
        "question": "How early must an unaccompanied shipment be reported?",
        "answer": "Customs says reports should generally be filed at least 72 hours before a qualifying SVI shipment is sent out of New Zealand or received from overseas, subject to the legal circumstances and any permitted later reporting."
      }
    ],
    "sources": [
      {
        "label": "New Zealand Customs — New reporting requirements for high-value goods crossing New Zealand’s border (25 November 2026)",
        "url": "https://www.customs.govt.nz/about-us/news/important-notices/new-reporting-requirements-for-high-value-goods-crossing-new-zealands-border"
      },
      {
        "label": "New Zealand Customs — Border Cash Report and Stored Value Instruments Report",
        "url": "https://www.customs.govt.nz/travel-to-and-from-new-zealand/border-cash-report-and-stored-value-instruments-report"
      },
      {
        "label": "New Zealand Customs — Border Cash Report form and guidance",
        "url": "https://www.customs.govt.nz/travel-to-and-from-new-zealand/border-cash-report"
      },
      {
        "label": "GTI related Insight — Export Compliance Checklist for New Exporters",
        "url": "https://www.globaltradeintell.com/insights/export-compliance-checklist"
      },
      {
        "label": "GTI services — Export-import documentation and compliance advisory",
        "url": "https://www.globaltradeintell.com/services"
      }
    ]
  },
  {
    "slug": "south-africa-zambia-customs-data-exchange-corridor-2026",
    "image": "supplyChainImg",
    "imageAvif": "supplyChainAvif",
    "imageWebp": "supplyChainWebp",
    "imageAlt": "Container port at golden sunset with cranes and a cargo ship",
    "title": "South Africa and Zambia Agree Customs Data Exchange Before Goods Reach the Border",
    "excerpt": "SARS and the Zambia Revenue Authority have signed an interconnectivity agreement for pre-arrival customs information exchange. The initiative may improve risk assessment and declaration preparation, but no trader-facing go-live date or replacement procedure has yet been announced.",
    "category": "Supply Chain",
    "date": "Nov 30, 2026",
    "dateISO": "2026-11-30",
    "dateModifiedISO": "2026-11-30",
    "autoPublished": true,
    "byline": "Global Trade Intell Research Desk",
    "content": [],
    "readTime": "5 min",
    "seoTitle": "South Africa–Zambia Customs Data Exchange 2026: What Traders Should Know | GTI",
    "seoDescription": "SARS and ZRA signed a customs data-exchange agreement in November 2026. Understand the planned pre-arrival corridor, current limits and practical checks for traders.",
    "searchKeywords": [
      "South Africa Zambia customs data exchange 2026",
      "SARS ZRA customs interconnectivity agreement",
      "Southern Africa pre arrival customs information",
      "Zambia South Africa trade corridor customs",
      "South Africa Zambia customs clearance procedures"
    ],
    "sections": [
      {
        "id": "sarzra-agreement",
        "heading": "What the two customs authorities signed",
        "paragraphs": [
          "The South African Revenue Service (SARS) announced on 23 November 2026 that it had signed an interconnectivity agreement with the Zambia Revenue Authority (ZRA) to exchange customs information automatically before goods reach the border. ZRA separately reported the agreement on 26 November. The authorities said the signing took place on 20 November.",
          "The arrangement is designed to let the two administrations exchange agreed consignment information electronically. The authorities say the information can support pre-arrival and post-arrival risk assessment, targeted inspections and audits, improved reconciliation of export and import records, and preparation of customs declarations before a consignment reaches the border."
        ]
      },
      {
        "id": "sarzra-trader-impact",
        "heading": "What may change for cross-border trade",
        "paragraphs": [
          "The corridor is intended to improve the timing and quality of customs information between South Africa and Zambia. Earlier access to consistent shipment data may help customs identify discrepancies and focus inspections on higher-risk movements, while allowing compliant cargo to be prepared for clearance. SARS says it has a similar arrangement with Malawi and is engaging with Zimbabwe, with the Democratic Republic of Congo identified for possible future inclusion.",
          "However, the November announcement is an agreement between customs administrations, not a new tariff, customs valuation rule or general trader-facing statutory filing requirement. The authorities have not published a detailed operational go-live date, full technical data specification or transition timetable in the announcements reviewed. Traders should not assume a new form, portal or pre-arrival deadline has already replaced existing procedures."
        ]
      },
      {
        "id": "sarzra-current-documents",
        "heading": "Existing shipment documentation remains important",
        "paragraphs": [
          "ZRA’s published transit guidance continues to describe commercial declarations made before goods arrive at the border, supported by documents such as invoices, airway bills, cargo or road manifests, bills of lading, contracts, certificates and permits for controlled or restricted goods. It also says original documents are submitted at arrival and that the physical goods must match the declaration. These published procedures should continue to be followed unless the relevant customs authority issues updated operational instructions.",
          "For Indian exporters shipping to Zambia through South African logistics routes, coordinate with the Zambian importer, South African transit agent, customs broker and carrier. Keep product descriptions, quantities, origin details, invoice values, transport documents and permits consistent across export, transit and import declarations. Ask the local agent whether route-specific implementation instructions have been issued."
        ]
      },
      {
        "id": "sarzra-monitoring-actions",
        "heading": "What logistics and compliance teams should monitor",
        "paragraphs": [
          "Businesses using the South Africa–Zambia corridor should monitor notices from both SARS and ZRA before changing their shipment SOPs. Confirm whether any pre-arrival data is requested by the broker, who submits it, which system is used and whether the requirement is operational or still part of the authority-to-authority implementation phase. Avoid assuming the agreement guarantees shorter clearance times; announced benefits are objectives, not measured service commitments.",
          "GTI’s supply-chain and export-import documentation advisory can help businesses map their route, broker responsibilities and document hand-offs while the corridor is implemented. The immediate task is operational readiness and information consistency, not a premature change to the customs declaration process."
        ]
      }
    ],
    "faqs": [
      {
        "question": "When was the South Africa–Zambia customs data-exchange agreement announced?",
        "answer": "SARS announced it on 23 November 2026 and ZRA published its own announcement on 26 November. The authorities said the agreement was signed on 20 November."
      },
      {
        "question": "Does the agreement introduce a new customs filing requirement for traders?",
        "answer": "The announcements describe an authority-to-authority information exchange. They do not set out a new general trader-facing form or filing deadline. Traders should continue following existing customs procedures until operational instructions are published."
      },
      {
        "question": "Will the corridor guarantee faster clearance?",
        "answer": "No guaranteed clearance time has been announced. The authorities intend to improve risk assessment, data accuracy and preparation for compliant cargo, but implementation details and measured outcomes were not stated."
      },
      {
        "question": "What should exporters do now?",
        "answer": "Coordinate with local importers, transit agents and customs brokers; maintain consistent invoices, manifests, bills of lading, permits and declarations; and monitor SARS and ZRA for route-specific implementation guidance."
      }
    ],
    "sources": [
      {
        "label": "South African Revenue Service — Connected customs corridor to accelerate trade across Southern Africa (23 November 2026)",
        "url": "https://www.sars.gov.za/media-release/sars-advances-connected-customs-corridor-to-accelerate-trade-across-southern-africa/"
      },
      {
        "label": "Zambia Revenue Authority — ZRA and SARS sign customs-to-customs data exchange agreement (26 November 2026)",
        "url": "https://www.zra.org.zm/zra-sars-sign-customs-to-customs-data-exchange-agreement/"
      },
      {
        "label": "Zambia Revenue Authority — Transit procedures for commercial consignments",
        "url": "https://www.zra.org.zm/transit-procedures/"
      },
      {
        "label": "GTI related Insight — Supply Chain Resilience: Lessons from 2025",
        "url": "https://www.globaltradeintell.com/insights/supply-chain-resilience-lessons"
      },
      {
        "label": "GTI services — Export-import, logistics and documentation advisory",
        "url": "https://www.globaltradeintell.com/services"
      }
    ]
  },
  {
    slug: "canada-canned-vegetable-safeguard-indian-exporters-2026",
    image: __complianceChecklistImg__,
    imageAvif: __complianceChecklistAvif__,
    imageWebp: __complianceChecklistWebp__,
    imageAlt: "Export compliance checklist, paperwork and pen on a warm-lit desk",
    title: "Canada’s Canned Vegetable Safeguard Starts 1 December: What Indian Exporters Must Check",
    excerpt: "Canada’s final safeguard introduces a tariff-rate quota for specified canned vegetables from 1 December 2026. Indian-origin products are not listed in the developing-country exclusion, so exporters and Canadian importers should confirm product scope, origin and shipment-specific permits before dispatch.",
    category: "Trade Policy",
    date: "Nov 30, 2026",
    dateISO: "2026-11-30",
    dateModifiedISO: "2026-11-30",
    autoPublished: true,
    readTime: "6 min",
    seoTitle: "Canada Canned Vegetable Safeguard 2026: India Exporter Guide | GTI",
    seoDescription: "Understand Canada’s 1 December 2026 canned vegetable safeguard, 13 million kg first-year quota, shipment permits, 50% above-quota surtax and India’s origin position.",
    searchKeywords: [
      "Canada canned vegetable safeguard 2026",
      "Indian canned vegetable exports to Canada",
      "Canada canned vegetables tariff-rate quota",
      "CBSA Customs Notice 26-30",
      "Canada shipment-specific import permit",
      "canned chickpeas safeguard Canada"
    ],
    byline: "Global Trade Intell Research Desk",
    content: [],
    sections: [
      {
        "id": "canada-safeguard-start-date",
        "heading": "What changes from 1 December 2026?",
        "paragraphs": [
          "Canada’s final safeguard on specified canned vegetable imports takes effect on 1 December 2026 and is scheduled to run through 17 June 2029. It replaces the provisional safeguard that applied from 19 June to 30 November 2026. The final measure is a tariff-rate quota (TRQ): covered imports admitted within the available quota under a valid shipment-specific permit are not subject to the safeguard surtax; imports without the required permit are treated as over-quota and face the applicable surtax.",
          "For the first year, the total quota is 13 million kilograms. The above-quota surtax is 50% in the first period, with the rate scheduled to decline over later periods. This is a safeguard measure on the covered goods, not a general 50% duty on every vegetable product entering Canada."
        ]
      },
      {
        "id": "canada-covered-products-origin",
        "heading": "Which products and origins are covered?",
        "paragraphs": [
          "The order covers specified canned corn, peas, green beans, wax beans, peas-and-carrots mixes, mixed vegetables, and canned white, black, red and pinto beans, as well as canned chickpeas, when classified under the tariff items listed in the order. The measure applies across retail, food-service, industrial and bulk packaging. It concerns vegetables packed in metal cans; vegetables in glass jars are excluded. Fresh, dried and frozen vegetables, certain meals in which vegetables are not the primary component, and specified substantially altered products are also outside the measure.",
          "The order excludes certain named trade partners and developing countries or territories listed in Appendix B to CBSA Customs Notice 26-30. India does not appear in that Appendix B list. Indian exporters of covered products should therefore not assume that the developing-country exclusion protects their goods. Origin must be determined under the applicable Canadian origin rules; transshipment alone does not change origin."
        ]
      },
      {
        "id": "canada-trq-permit-process",
        "heading": "How the quota and permit process works",
        "paragraphs": [
          "Global Affairs Canada administers shipment-specific import permits through its import-control system, while CBSA administers the surtax and customs accounting. Portions of the first-year quota are reserved for the United States, the European Union and Thailand; the remaining quantity is available to other origins subject to the measure. Importers should confirm the relevant sub-period allocation and permit before the shipment is dispatched, not assume that quota space will remain available at arrival.",
          "CBSA Notice 26-30 specifies separate safeguard codes for covered goods entered with a valid permit and those entered without one. Importers and brokers should use the correct code and customs-accounting treatment. The notice also explains that, for some shipments imported before 1 December, the relevant accounting date may affect which safeguard rate applies."
        ]
      },
      {
        "id": "canada-exporter-action-checklist",
        "heading": "What Indian exporters should do now",
        "paragraphs": [
          "Map each SKU to the Canadian tariff classification and compare the product’s physical form, packaging and composition with the order’s exact scope. Obtain written confirmation from the Canadian importer that a shipment-specific permit is available for the relevant quota period. Confirm country of origin, the available quota balance, the applicable safeguard code and who bears any surtax under the contract and delivery terms. Rework landed-cost calculations before issuing or renewing quotations.",
          "GTI can help organise product-classification, origin and trade-compliance checks for a Canada-bound shipment. The existing export compliance checklist and GTI services page are included in further reading."
        ]
      }
    ],
    faqs: [
      {
        "question": "Does the 50% safeguard apply to every canned vegetable imported into Canada?",
        "answer": "No. It applies to the specified canned vegetable products and tariff classifications in the order. Glass-jar products, fresh, dried or frozen vegetables and several other defined categories are excluded."
      },
      {
        "question": "Are Indian-origin canned chickpeas exempt as developing-country goods?",
        "answer": "India is not listed in Appendix B to CBSA Customs Notice 26-30. Indian exporters should not assume the developing-country exclusion applies. Confirm the product classification and origin against the order and customs notice."
      },
      {
        "question": "How can a Canadian importer avoid the above-quota surtax?",
        "answer": "The importer must obtain a valid shipment-specific permit from Global Affairs Canada and ensure the goods are accounted for within the applicable quota allocation and sub-period."
      },
      {
        "question": "Does the measure apply to shipments already in transit on 1 December?",
        "answer": "The statutory order includes a specific in-transit exception. The importer should check the exact transit conditions and supporting evidence in SOR/2026-135 and CBSA Notice 26-30 before relying on it."
      }
    ],
    sources: [
      {
        "label": "CBSA Customs Notice 26-30 — Final safeguard measure and product, origin and permit rules",
        "url": "https://www.cbsa-asfc.gc.ca/publications/cn-ad/cn26-30-eng.html"
      },
      {
        "label": "Department of Finance Canada — Final safeguard measure on canned vegetables, 25 November 2026",
        "url": "https://www.canada.ca/en/department-finance/news/2026/11/canada-moves-forward-with-final-safeguard-measure-on-canned-vegetables-imports-to-protect-canadian-producers.html"
      },
      {
        "label": "Global Affairs Canada — Notice to Importers No. 1171, effective 1 December 2026",
        "url": "https://www.international.gc.ca/trade-commerce/controls-controles/notices-avis/1171.aspx?lang=eng"
      },
      {
        "label": "Certain Canned Vegetable Goods Surtax Order, SOR/2026-135 — Exceptions and in-transit provision",
        "url": "https://laws-lois.justice.gc.ca/eng/regulations/SOR-2026-135/section-2.html"
      },
      {
        "label": "GTI related guide — Export Compliance Checklist for New Exporters",
        "url": "https://www.globaltradeintell.com/insights/export-compliance-checklist"
      },
      {
        "label": "GTI services — Trade compliance and export-import advisory",
        "url": "https://www.globaltradeintell.com/services"
      }
    ],
  },
  {
    slug: "canada-indonesia-cepa-entry-into-force-2026",
    image: __emergingMarketsImg__,
    imageAvif: __emergingMarketsAvif__,
    imageWebp: __emergingMarketsWebp__,
    imageAlt: "World trade map and business planning materials on a desk",
    title: "Canada–Indonesia CEPA Takes Effect 1 December: Tariff and Origin Checks for Exporters",
    excerpt: "Eligible Indonesian-origin goods receive Canada’s Indonesia Tariff treatment from 1 December 2026. Indian exporters competing in Canada should compare product-level tariff treatment while all businesses verify origin, classification and the agreement’s rules before claiming preferences.",
    category: "Market Trends",
    date: "Nov 30, 2026",
    dateISO: "2026-11-30",
    dateModifiedISO: "2026-11-30",
    autoPublished: true,
    readTime: "5 min",
    seoTitle: "Canada–Indonesia CEPA 2026: Tariffs, Origin and Export Impact | GTI",
    seoDescription: "Canada–Indonesia CEPA takes effect on 1 December 2026. Learn how IDT tariff code 36, product schedules and rules of origin affect exporters and Canadian importers.",
    searchKeywords: [
      "Canada Indonesia CEPA 2026",
      "Indonesia Tariff IDT code 36",
      "Canada preferential tariff Indonesia",
      "Canada Indonesia rules of origin",
      "Canadian import tariff schedule 2026",
      "Indian exporters competing in Canada"
    ],
    byline: "Global Trade Intell Research Desk",
    content: [],
    sections: [
      {
        "id": "canada-indonesia-cepa-entry-date",
        "heading": "What changes on 1 December 2026?",
        "paragraphs": [
          "The Canada–Indonesia Comprehensive Economic Partnership Agreement (CEPA) enters into force on 1 December 2026. CBSA Customs Notice 26-29 confirms that eligible Indonesian-origin goods imported into Canada receive Indonesia Tariff treatment from that date. The Canadian Customs Tariff identifies this treatment as IDT, code 36, and the updated tariff publication reflects the applicable rates across tariff items in Chapters 1 to 99.",
          "This is a preferential tariff framework, not a blanket zero-duty announcement. The actual rate depends on the Canadian tariff item and the applicable staging in Canada’s schedule. Some lines may receive immediate reductions while others follow staged reductions or retain duties."
        ]
      },
      {
        "id": "canada-indonesia-product-rate-check",
        "heading": "Check the tariff line, not just the agreement headline",
        "paragraphs": [
          "Exporters and importers should use the 2026 Canadian tariff and the CEPA tariff schedule to compare the normal treatment with the IDT rate for the precise product. Classification at the Canadian tariff-item level matters: a broad commercial description or an HS heading alone may not identify the applicable preference. The CBSA notice also reminds importers that they may seek a ruling where there is doubt about origin, classification or value for duty.",
          "The agreement’s tariff-reduction schedule states that year-one reductions take effect on the date the agreement enters into force; subsequent annual stages take effect on 1 January of each following year. A product’s exact concession should therefore be read from the relevant schedule rather than inferred from a summary of the agreement."
        ]
      },
      {
        "id": "canada-indonesia-origin-documentation",
        "heading": "Preferential treatment depends on origin",
        "paragraphs": [
          "Goods must satisfy the CEPA rules of origin to qualify for IDT treatment. Shipping a product through Indonesia, invoicing it from an Indonesian trader or carrying out minor handling there does not by itself make the goods Indonesian-origin. The exporter and importer should identify the product-specific origin rule, determine whether the goods are wholly obtained or sufficiently produced under the relevant rule, and retain the records needed to support the claim.",
          "Before claiming preference, confirm the agreement’s origin procedures and certification requirements, the correct tariff classification, the applicable rate and the evidence that the importer must hold. Where inputs come from third countries, retain supplier declarations and production records that support the origin analysis."
        ]
      },
      {
        "id": "canada-indonesia-india-exporter-implications",
        "heading": "What Indian exporters should review",
        "paragraphs": [
          "For Indian suppliers competing with Indonesian products in Canada, the agreement may change relative landed costs on specific tariff lines. It does not automatically make Indonesian products more competitive across every sector, and it does not create a new preference for Indian-origin goods. The commercial effect must be tested product by product against the Canadian tariff, freight, specifications, origin compliance and supplier pricing.",
          "Indian exporters should identify products where Indonesia is a direct competitor, compare the new IDT rate with the tariff treatment applicable to India, and discuss any sourcing or price changes with Canadian buyers. GTI can assist with product-level tariff comparisons, origin-document checks and export-market readiness; see the related ASEAN FTA guide and GTI services in further reading."
        ]
      }
    ],
    faqs: [
      {
        "question": "When does the Canada–Indonesia CEPA enter into force?",
        "answer": "The agreement enters into force on 1 December 2026. CBSA Customs Notice 26-29 confirms Indonesia Tariff treatment for eligible Indonesian-origin goods from that date."
      },
      {
        "question": "Does every Indonesian product enter Canada duty-free from 1 December?",
        "answer": "No. The applicable rate depends on the Canadian tariff item and the CEPA tariff schedule. Some reductions are staged, and origin requirements must be met."
      },
      {
        "question": "What is Canada’s IDT tariff treatment code?",
        "answer": "CBSA identifies the Indonesia Tariff as IDT, code 36, in the Canadian Customs Tariff."
      },
      {
        "question": "Can goods shipped through Indonesia automatically claim CEPA preference?",
        "answer": "No. The product must meet the applicable CEPA rule of origin and the importer must retain the required evidence and origin documentation."
      }
    ],
    sources: [
      {
        "label": "CBSA Customs Notice 26-29 — Indonesia Tariff treatment from 1 December 2026",
        "url": "https://www.cbsa.gc.ca/publications/cn-ad/cn26-29-eng.html"
      },
      {
        "label": "Global Affairs Canada — Canada–Indonesia CEPA status and agreement resources",
        "url": "https://www.international.gc.ca/trade-commerce/trade-agreements-accords-commerciaux/agr-acc/indonesia-indonesie/cepa-apeg/index.aspx?lang=eng"
      },
      {
        "label": "Global Affairs Canada — Full text of the Canada–Indonesia CEPA, including tariff schedules",
        "url": "https://www.international.gc.ca/trade-commerce/trade-agreements-accords-commerciaux/agr-acc/indonesia-indonesie/cepa-apeg/text-texte.aspx?lang=eng"
      },
      {
        "label": "Indonesia Ministry of Trade — Indonesia–Canada CEPA and implementation resources",
        "url": "https://ditjenppi.kemendag.go.id/bilateral/amerika/kanada"
      },
      {
        "label": "GTI related guide — ASEAN Free Trade Agreements: Opportunities for Exporters",
        "url": "https://www.globaltradeintell.com/insights/asean-free-trade-agreements"
      },
      {
        "label": "GTI services — Market-entry and trade-compliance advisory",
        "url": "https://www.globaltradeintell.com/services"
      }
    ],
  },
  {
    slug: "ustr-brazil-section-301-sugar-aircraft-proposal-2026",
    image: __complianceChecklistImg__,
    imageAvif: __complianceChecklistAvif__,
    imageWebp: __complianceChecklistWebp__,
    imageAlt: "Trade compliance checklist and export documents on a business desk",
    title: "USTR’s Brazil Section 301 Proposal: Why Sugar and Aircraft Exporters Should Watch",
    excerpt: "A separate U.S. Section 301 proceeding proposes changes to duties on certain sugar products and finished aircraft linked to Brazil. The sugar proposal is framed on a non-discriminatory basis, so exporters from other origins should also assess potential exposure if it is adopted.",
    category: "Trade Policy",
    date: "Nov 30, 2026",
    dateISO: "2026-11-30",
    dateModifiedISO: "2026-11-30",
    autoPublished: true,
    readTime: "5 min",
    seoTitle: "Brazil Section 301 Proposal 2026: Sugar and Aircraft Tariffs | GTI",
    seoDescription: "USTR’s separate Brazil Section 301 proposal covers certain sugar imports and finished aircraft. Review the proposal status, consultation dates and possible implications for other sugar origins.",
    searchKeywords: [
      "Brazil Section 301 proposal November 2026",
      "USTR Brazil sugar tariff proposal",
      "US tariff proposal sugar imports 2026",
      "finished aircraft 10 percent USTR",
      "Section 301 consultation December 2026",
      "Indian sugar exporters US market"
    ],
    byline: "Global Trade Intell Research Desk",
    content: [],
    sections: [
      {
        "id": "brazil-section301-separate-proceeding",
        "heading": "A separate Section 301 proceeding—not the 14-economy investigation",
        "paragraphs": [
          "On 25 November 2026, the Office of the United States Trade Representative (USTR) invited public comment on proposed modifications to the existing Section 301 action concerning Brazil. This is separate from USTR’s 25 November determinations and proposals covering 14 economies, including India. The two proceedings have different investigation histories, products, proposed actions and consultation dates; they should not be combined when assessing a shipment.",
          "The background matters. The United States imposed a 25% Section 301 tariff on certain Brazilian goods in July 2026, subject to the exclusions then specified. The new notice proposes changes to the treatment of certain sugar products and finished aircraft. No new effective date for these proposed modifications is established in the notice."
        ]
      },
      {
        "id": "brazil-sugar-proposal-scope",
        "heading": "What USTR is proposing for sugar and aircraft",
        "paragraphs": [
          "For certain raw and refined sugar products, USTR proposes replacing the existing 25% ad valorem Section 301 tariff with an additional specific tariff. The proposal is framed on a non-discriminatory basis. USTR explains that sugar is fungible and that a Brazil-only measure could be undermined if Brazilian supply were redirected through other sugar-producing origins. If adopted as proposed, the measure could therefore affect relevant sugar imports from origins beyond Brazil, subject to the final tariff description and exclusions.",
          "For finished aircraft from Brazil, USTR proposes terminating the current exemption and applying a 10% ad valorem Section 301 duty. The proposal concerns finished aircraft; it should not be extended by assumption to every aircraft component, part or aerospace product. Importers must match the final legal tariff lines and product descriptions if the proposal advances."
        ]
      },
      {
        "id": "brazil-section301-consultation-dates",
        "heading": "Consultation dates and current legal status",
        "paragraphs": [
          "The proposal is open for public comment. Requests to appear at the hearing, together with a summary of testimony, are due by 7 December 2026. Written comments are due by 30 December 2026. USTR has scheduled the public hearing for 14 January 2027. These are consultation milestones, not tariff commencement dates.",
          "Businesses should distinguish the existing July 2026 duties on specified Brazilian goods from the new sugar and aircraft modifications, which remain proposals. Do not add a proposed specific sugar duty or the proposed aircraft rate to a current landed-cost calculation as though it were already in force."
        ]
      },
      {
        "id": "brazil-proposal-exporter-actions",
        "heading": "What exporters and U.S. importers should do",
        "paragraphs": [
          "Sugar exporters from India and other origins should ask U.S. importers to monitor the proposed non-discriminatory sugar treatment, identify the relevant U.S. tariff lines and model scenarios separately from current duties. Brazilian sugar suppliers and aircraft manufacturers should examine the product scope and consider whether to provide evidence during the consultation. Importers should retain origin and classification records and avoid assuming that routing through a third country changes origin.",
          "GTI already has a separate guide to the 14-economy Section 301 proposal. This Brazil proceeding is distinct, but both demonstrate why exporters should maintain product-level tariff and origin registers. GTI can help organise classification, origin and customs-compliance information before commercial pricing decisions."
        ]
      }
    ],
    faqs: [
      {
        "question": "Are the proposed Brazil Section 301 changes already in force?",
        "answer": "No. The November 25 notice invites public comments on proposed modifications. It does not establish a commencement date for the sugar or finished-aircraft proposals."
      },
      {
        "question": "Could the proposed sugar tariff affect Indian-origin sugar?",
        "answer": "The proposal is described as non-discriminatory. If adopted in that form, it could cover relevant sugar imports from origins beyond Brazil. The final tariff lines, rate and exclusions must be checked in the enacted measure."
      },
      {
        "question": "What tariff is proposed for finished aircraft from Brazil?",
        "answer": "USTR proposes removing the existing exemption and applying a 10% ad valorem Section 301 duty to finished aircraft imports from Brazil."
      },
      {
        "question": "What are the consultation deadlines?",
        "answer": "Requests to appear at the hearing with a testimony summary are due 7 December 2026; written comments are due 30 December 2026; and the hearing is scheduled for 14 January 2027."
      }
    ],
    sources: [
      {
        "label": "USTR — Proposed modifications to the Section 301 action regarding Brazil, 25 November 2026",
        "url": "https://ustr.gov/about/policy-offices/press-office/press-releases/2026/november/ustr-invites-public-comment-proposed-modifications-section-301-action-regarding-brazils-unreasonable"
      },
      {
        "label": "Federal Register — Proposed modification of the Brazil Section 301 action, 30 November 2026 (FR Doc. 2026-24231)",
        "url": "https://www.govinfo.gov/content/pkg/FR-2026-11-30/html/2026-24231.htm"
      },
      {
        "label": "United States Code — Trade Act of 1974, Section 307 (19 U.S.C. § 2417), authority to modify Section 301 actions",
        "url": "https://uscode.house.gov/view.xhtml?req=granuleid:USC-prelim-title19-section2417&num=0&edition=prelim"
      },
      {
        "label": "GTI related article — U.S. Section 301 Proposals: India and 13 Other Economies",
        "url": "https://www.globaltradeintell.com/insights/us-section-301-proposed-tariffs-india-14-economies-2026"
      },
      {
        "label": "GTI services — Trade compliance and export-import advisory",
        "url": "https://www.globaltradeintell.com/services"
      }
    ],
  },
  {
    slug: "japan-antidumping-duties-steel-bpa-potassium-hydroxide-2026",
    image: __complianceChecklistImg__,
    imageAvif: __complianceChecklistAvif__,
    imageWebp: __complianceChecklistWebp__,
    imageAlt: "Trade compliance papers and checklist on a warm-lit desk",
    title: "Japan Confirms New Trade Remedies on Steel and BPA, Extends Potassium Hydroxide Duties",
    excerpt: "Japan has confirmed definitive anti-dumping duties on specified Korean and Chinese galvanized steel and on Korean and Taiwanese Bisphenol A from 3 December 2026. It has also decided to extend duties on Korean and Chinese potassium hydroxide, with the final Cabinet Order scheduled for publication on 2 December.",
    category: "Trade Policy",
    date: "Nov 30, 2026",
    dateISO: "2026-11-30",
    dateModifiedISO: "2026-11-30",
    autoPublished: true,
    readTime: "6 min",
    seoTitle: "Japan Anti-Dumping Duties 2026: Steel, BPA and KOH | GTI",
    seoDescription: "Review Japan’s December 2026 anti-dumping measures on galvanized steel and BPA, plus the extension of potassium hydroxide duties by country of origin.",
    searchKeywords: [
      "Japan anti-dumping duties December 2026",
      "Japan galvanized steel duty Korea China",
      "Japan Bisphenol A anti-dumping Taiwan Korea",
      "Japan potassium hydroxide duty extension",
      "Japan trade remedy exporters 2026",
      "Indian chemical exporters Japan"
    ],
    byline: "Global Trade Intell Research Desk",
    content: [],
    sections: [
      {
        "id": "japan-trade-remedy-december-2026",
        "heading": "Three separate trade-remedy decisions announced on 27 November",
        "paragraphs": [
          "Japan’s Ministry of Finance announced three Cabinet decisions on 27 November 2026. Two introduce definitive anti-dumping duties from 3 December on specified products from named origins. The third extends the taxable period for existing anti-dumping duties on potassium hydroxide from South Korea and China. These are origin-specific trade remedies, not general duties on the same products from every country.",
          "Importers should distinguish the product descriptions and country-of-origin conditions in each decision. A product’s commercial name or supplier address alone is not enough to establish whether a measure applies."
        ]
      },
      {
        "id": "japan-galvanized-steel-duty",
        "heading": "Hot-dipped galvanized steel: definitive duties on Korea and China",
        "paragraphs": [
          "Japan will impose definitive anti-dumping duties on hot-dipped galvanized steel coil, sheet and strip originating in South Korea and mainland China, excluding Hong Kong and Macao. The duties are scheduled to apply from 3 December 2026 through 2 December 2031. The rates remain within the 29.2% to 55.3% range, depending on the exporter, matching the provisional rates imposed during the investigation.",
          "The product is used in construction and manufacturing, including guardrails, housing, fencing and electrical-appliance components. Japanese buyers and customs brokers should match the product’s technical description and origin to the Cabinet Order and exporter-specific rate rather than relying only on a broad steel category."
        ]
      },
      {
        "id": "japan-bisphenol-a-duty",
        "heading": "Bisphenol A: duties on specified Korean and Taiwanese origin",
        "paragraphs": [
          "Japan has also decided to impose anti-dumping duties on Bisphenol A originating in South Korea and Taiwan from 3 December 2026 through 2 December 2031. The announced rates range from 2.4% to 8.7%, depending on the exporter. Products of LG Chem, Ltd. are excluded from the stated Korean-origin measure. BPA is used as a feedstock for polycarbonate and epoxy resins, so downstream resin and chemical manufacturers should check their supplier and origin records."
        ]
      },
      {
        "id": "japan-potassium-hydroxide-extension",
        "heading": "Potassium hydroxide: extension decision awaits publication of the order",
        "paragraphs": [
          "Japan’s Cabinet has decided to extend the taxable period for anti-dumping duties on potassium hydroxide originating in South Korea and China until 1 December 2031. The Ministry of Finance says the Cabinet Order is scheduled for publication on 2 December 2026. Its background states the existing rates as 49.5% for Korea and 73.7% for China. Importers should check the published order for the exact application period and exporter treatment before relying on those rates for an entry.",
          "Indian manufacturers may examine potential supply opportunities where Japanese buyers currently source from affected origins, but no automatic market opportunity follows. Product specifications, Japanese customer qualification, classification, quality requirements and genuine Indian origin remain essential. GTI’s related EU trade-defence article and services page provide further context for trade-remedy and compliance reviews."
        ]
      }
    ],
    faqs: [
      {
        "question": "When do Japan’s new galvanized-steel and BPA duties begin?",
        "answer": "The announced definitive duties on specified galvanized steel and BPA are scheduled to apply from 3 December 2026 through 2 December 2031."
      },
      {
        "question": "Do the steel duties apply to Indian-origin steel?",
        "answer": "The announced measure is origin-specific to South Korea and mainland China, with Hong Kong and Macao excluded from the China reference. Indian-origin goods are not covered merely because they are the same product, but origin must be established correctly."
      },
      {
        "question": "What are the announced BPA duty rates?",
        "answer": "The Ministry of Finance states a range of 2.4% to 8.7%, depending on exporter. It also identifies an exclusion for products of LG Chem, Ltd. from the Korean-origin measure."
      },
      {
        "question": "What should importers know about potassium hydroxide?",
        "answer": "Japan has decided to extend the period until 1 December 2031. The Cabinet Order is scheduled for publication on 2 December 2026, so importers should verify the final order and application period before customs entry."
      }
    ],
    sources: [
      {
        "label": "Japan Ministry of Finance — Definitive anti-dumping duties on hot-dipped galvanized steel from Korea and China",
        "url": "https://www.mof.go.jp/english/policy/customs_tariff/traderemedy/20261127-1_e.html"
      },
      {
        "label": "Japan Ministry of Finance — Anti-dumping duties on BPA from Korea and Taiwan",
        "url": "https://www.mof.go.jp/english/policy/customs_tariff/traderemedy/20261127-2_e.html"
      },
      {
        "label": "Japan Ministry of Finance — Extension of potassium hydroxide anti-dumping duties",
        "url": "https://www.mof.go.jp/english/policy/customs_tariff/traderemedy/20261127-3_e.html"
      },
      {
        "label": "Japan Ministry of Finance — Anti-dumping duty information and trade-remedy announcements",
        "url": "https://www.mof.go.jp/english/policy/customs_tariff/traderemedy/anti-dumping-duty.htm"
      },
      {
        "label": "GTI related article — EU Trade Defence: What Indian Steel and PVDF Exporters Need to Know",
        "url": "https://www.globaltradeintell.com/insights/eu-trade-defence-indian-steel-pvdf-exports-2026"
      },
      {
        "label": "GTI services — Trade compliance and market-access advisory",
        "url": "https://www.globaltradeintell.com/services"
      }
    ],
  },
  {
    slug: "india-silver-customs-tariff-value-revised-november-2026",
    image: __complianceChecklistImg__,
    imageAvif: __complianceChecklistAvif__,
    imageWebp: __complianceChecklistWebp__,
    imageAlt: "Customs valuation paperwork and an export-import checklist on a desk",
    title: "India Revises Notified Customs Tariff Value for Specified Silver Imports to USD 1,293/kg",
    excerpt: "CBIC Notification 97/2026-Customs (N.T.), dated 26 November and effective 27 November 2026, sets the notified tariff value at USD 1,293 per kilogram for specified silver categories, replacing the value notified three days earlier.",
    category: "Trade Policy",
    date: "Nov 30, 2026",
    dateISO: "2026-11-30",
    dateModifiedISO: "2026-11-30",
    autoPublished: true,
    readTime: "4 min",
    seoTitle: "India Silver Customs Tariff Value 2026: USD 1,293/kg | GTI",
    seoDescription: "CBIC Notification 97/2026 sets the notified tariff value for specified silver imports at USD 1,293/kg from 27 November 2026. Check the precise scope and exclusions.",
    searchKeywords: [
      "India silver tariff value November 2026",
      "Notification 97/2026 Customs NT",
      "silver customs tariff value 1293 per kg",
      "CBIC silver import valuation",
      "India customs silver tariff value 2026",
      "Notification 96/2026 Customs NT"
    ],
    byline: "Global Trade Intell Research Desk",
    content: [],
    sections: [
      {
        "id": "india-silver-tariff-value-effective-date",
        "heading": "What changed from 27 November 2026?",
        "paragraphs": [
          "The Central Board of Indirect Taxes and Customs issued Notification No. 97/2026-Customs (N.T.) on 26 November 2026 under Section 14(2) of the Customs Act, 1962. It replaces the tariff-value tables under Notification 36/2001-Customs (N.T.) and comes into force on 27 November 2026. For specified silver categories, the notified customs tariff value is USD 1,293 per kilogram.",
          "The change follows Notification No. 96/2026-Customs (N.T.), dated 23 November and effective 24 November, which had specified USD 1,496 per kilogram for the relevant silver entries. Notification 97 therefore superseded that value after only a short interval. Importers should use the notification in force on the relevant customs date rather than rely on an earlier worksheet or broker circular."
        ]
      },
      {
        "id": "india-silver-tariff-value-scope",
        "heading": "The notified value has a defined product scope",
        "paragraphs": [
          "Notification 97 updates specified silver entries under Tables 2 of the tariff-value notification. The Gazette text covers silver in the categories described in the notification, including specified forms under headings 71 or 98 and the stated forms under heading 71. Its explanation expressly excludes foreign-currency coins, jewellery made of silver and articles made of silver from the relevant general silver entry. The treatment of medallions, silver coins and semi-manufactured forms is defined by the exact entry and import channel.",
          "This is not a universal USD 1,293 valuation for every item containing silver. Importers must read the full entry description, tariff heading, benefit reference and stated exclusions together. A jewellery article, silver utensil or other finished article should not be brought within the notified silver entry simply because it contains silver."
        ]
      },
      {
        "id": "india-silver-tariff-value-meaning",
        "heading": "A tariff value is a customs benchmark, not a market quotation",
        "paragraphs": [
          "Section 14(2) authorises the Board to fix tariff values by notification for classes of imported or exported goods. Where a tariff value is fixed for the relevant goods, customs duty is chargeable with reference to that notified value. It should not be described as the current bullion-market price, the importer’s commercial purchase price or a general valuation of all silver transactions.",
          "The legal effect depends on whether the imported product falls within the notified entry. Classification, form, purity, packaging and the applicable exemption or benefit reference can therefore be material to the assessment."
        ]
      },
      {
        "id": "india-silver-importer-actions",
        "heading": "Practical checks for silver importers and customs teams",
        "paragraphs": [
          "Update valuation reference tables and customs checklists to reflect the 27 November effective date. Before filing a Bill of Entry, confirm the silver category, tariff heading, whether the goods are in a covered form, whether any stated exclusion applies and which notification is current on the relevant date. Reconcile the customs broker’s declaration with the invoice, packing list, assay or purity evidence and product description.",
          "Where classification or scope is uncertain, obtain a documented review before clearance rather than applying the per-kilogram figure to every silver product. GTI can assist with import-documentation and product-classification checks through its trade-compliance advisory services."
        ]
      }
    ],
    faqs: [
      {
        "question": "What is the revised silver tariff value under Notification 97/2026?",
        "answer": "USD 1,293 per kilogram for the specified silver entries covered by Notification No. 97/2026-Customs (N.T.), effective 27 November 2026."
      },
      {
        "question": "What was the previous notified value?",
        "answer": "Notification No. 96/2026-Customs (N.T.), effective 24 November 2026, specified USD 1,496 per kilogram for the relevant silver entry. Notification 97 replaced the tables from 27 November."
      },
      {
        "question": "Does the USD 1,293 value apply to silver jewellery and articles?",
        "answer": "The notification’s explanation excludes foreign-currency coins, silver jewellery and articles made of silver from the relevant general silver entry. The exact entry and product form must be checked."
      },
      {
        "question": "Is USD 1,293/kg the market price of silver?",
        "answer": "No. It is a notified customs tariff value under Section 14(2) for specified categories, not a general market quotation."
      }
    ],
    sources: [
      {
        "label": "Gazette of India — Notification No. 97/2026-Customs (N.T.), dated 26 November 2026",
        "url": "https://egazette.gov.in/WriteReadData/2026/278190.pdf"
      },
      {
        "label": "Gazette of India — Notification No. 96/2026-Customs (N.T.), dated 23 November 2026",
        "url": "https://egazette.gov.in/WriteReadData/2026/278152.pdf"
      },
      {
        "label": "CBIC Tax Information Portal — Customs Act, 1962, Section 14: Valuation of goods",
        "url": "https://taxinformation.cbic.gov.in/content-page/explore-act/1000028/1000002"
      },
      {
        "label": "GTI services — Import documentation and customs-compliance advisory",
        "url": "https://www.globaltradeintell.com/services"
      }
    ],
  },
  {
    slug: "new-zealand-high-value-goods-stored-value-instruments-reporting-2026",
    image: __complianceChecklistImg__,
    imageAvif: __complianceChecklistAvif__,
    imageWebp: __complianceChecklistWebp__,
    imageAlt: "Cross-border compliance checklist and customs paperwork on a desk",
    title: "New Zealand’s NZD 10,000 Border Reporting Now Covers Precious Metals and Stones",
    excerpt: "New Zealand Customs has highlighted reporting requirements for cash and specified stored value instruments, including precious metals and precious stones, valued at NZD 10,000 or more. Unaccompanied movements require advance reporting; the SVI paper form should be arranged before dispatch.",
    category: "Compliance",
    date: "Nov 30, 2026",
    dateISO: "2026-11-30",
    dateModifiedISO: "2026-11-30",
    autoPublished: true,
    readTime: "5 min",
    seoTitle: "New Zealand NZD 10,000 Border Report: Precious Metals and Gems | GTI",
    seoDescription: "New Zealand’s NZCS 337 report covers specified stored value instruments worth NZD 10,000 or more, including precious metals and stones. Check who reports and the 72-hour rule.",
    searchKeywords: [
      "New Zealand stored value instruments reporting 2026",
      "NZCS 337 precious metals reporting",
      "New Zealand NZD 10000 border report",
      "New Zealand precious stones export declaration",
      "New Zealand unaccompanied shipment 72 hours",
      "AML CFT cross-border reporting New Zealand"
    ],
    byline: "Global Trade Intell Research Desk",
    content: [],
    sections: [
      {
        "id": "new-zealand-svi-reporting-what-changed",
        "heading": "The reporting scope includes stored value instruments",
        "paragraphs": [
          "On 25 November 2026, New Zealand Customs issued an important notice reminding importers, exporters, freight forwarders, customs brokers and logistics operators of expanded border reporting for high-value goods. A Border Cash and Stored Value Instruments Report, form NZCS 337, is required when cash and/or covered stored value instruments worth NZD 10,000 or more, or the foreign-currency equivalent, are brought into or taken out of New Zealand, sent overseas as an unaccompanied shipment, or received from overseas.",
          "This is not a new rule that first commenced on 25 November. The Anti-Money Laundering and Countering Financing of Terrorism Amendment Act 2026 amended the statutory framework on 19 May 2026 to define stored value instruments and extend reporting to them. Customs’ November notice explains the practical coverage for traders and logistics businesses."
        ]
      },
      {
        "id": "new-zealand-what-assets-covered",
        "heading": "Which assets and instruments are covered?",
        "paragraphs": [
          "The statutory definition includes portable devices representing monetary value that can be redeemed for cash, such as vouchers or casino chips, and expressly includes gold, silver, precious metals and precious stones. New Zealand Customs’ guidance refers to qualifying precious metals and precious stones moving across the border. Debit cards and credit cards are excluded from the statutory definition.",
          "The threshold applies to the value of the cash or instruments moved, not simply to the invoice value of an ordinary shipment. Businesses handling bullion, precious-metal feedstock, gemstones or other qualifying instruments should identify whether a consignment or movement falls within the legal definition and threshold before arranging transport."
        ]
      },
      {
        "id": "new-zealand-reporting-deadlines-and-form",
        "heading": "Who reports, and when must the report be filed?",
        "paragraphs": [
          "For accompanied movements, the report is provided when the person presents themselves to Customs on arrival or departure. For unaccompanied movements, section 70 of the Act requires advance reporting at least 72 hours before the relevant receipt into New Zealand, departure from New Zealand, or receipt by the New Zealand recipient, as applicable. The person sending or receiving the asset should coordinate responsibility with the freight forwarder and Customs broker rather than assume the normal cargo declaration replaces this report.",
          "Customs states that paper form NZCS 337 can be used for both cash and stored value instruments. Its online border cash form currently supports cash only, not stored value instruments. A business moving SVIs should therefore arrange the paper form and filing route in advance."
        ]
      },
      {
        "id": "new-zealand-business-action",
        "heading": "Practical steps for exporters, importers and logistics operators",
        "paragraphs": [
          "Screen the contents and value of a movement before booking the shipment. Determine whether the item is a statutory stored value instrument, establish the value in NZ dollars or its foreign-currency equivalent, identify who is the sender and receiver, and confirm whether the movement is accompanied or unaccompanied. Build the 72-hour advance-reporting requirement into dispatch instructions where it applies.",
          "Keep a copy of the NZCS 337 report and supporting valuation or ownership records with the shipment file. Tell the New Zealand consignee and freight forwarder about the reporting requirement before dispatch. GTI can help incorporate destination-specific customs and documentation checks into an export or import shipment SOP."
        ]
      }
    ],
    faqs: [
      {
        "question": "What is the reporting threshold in New Zealand?",
        "answer": "NZD 10,000 or more, or the equivalent in another currency, for cash and qualifying stored value instruments moved into or out of New Zealand."
      },
      {
        "question": "Do precious metals and gemstones count as stored value instruments?",
        "answer": "Yes. The statutory definition expressly includes gold, silver, precious metals and precious stones, along with qualifying portable instruments such as vouchers or casino chips."
      },
      {
        "question": "How early must an unaccompanied shipment be reported?",
        "answer": "The Act requires the report at least 72 hours before the relevant receipt into New Zealand or departure from New Zealand, depending on the movement."
      },
      {
        "question": "Can the online form be used for precious-metal or gemstone shipments?",
        "answer": "Customs currently says the online form supports cash only. Paper form NZCS 337 can be used for both cash and stored value instruments."
      }
    ],
    sources: [
      {
        "label": "New Zealand Customs — New reporting requirements for high-value goods crossing the border, 25 November 2026",
        "url": "https://www.customs.govt.nz/about-us/news/important-notices/new-reporting-requirements-for-high-value-goods-crossing-new-zealands-border"
      },
      {
        "label": "New Zealand Legislation — Anti-Money Laundering and Countering Financing of Terrorism Amendment Act 2026, sections 17–20",
        "url": "https://www.legislation.govt.nz/act/public/2026/16/en/latest/sections/LMS1017352/"
      },
      {
        "label": "New Zealand Legislation — AML/CFT Act 2009, cross-border movement and reporting provisions",
        "url": "https://www.legislation.govt.nz/act/public/2009/0035/latest/whole.html"
      },
      {
        "label": "New Zealand Customs — Border Cash Report and Stored Value Instruments Report (NZCS 337)",
        "url": "https://www.customs.govt.nz/travel-to-and-from-new-zealand/border-cash-report-and-stored-value-instruments-report"
      },
      {
        "label": "GTI services — Export-import documentation and compliance advisory",
        "url": "https://www.globaltradeintell.com/services"
      }
    ],
  },
  {
    slug: "south-africa-zambia-customs-data-exchange-corridor-2026",
    image: __supplyChainImg__,
    imageAvif: __supplyChainAvif__,
    imageWebp: __supplyChainWebp__,
    imageAlt: "Cargo and supply-chain logistics moving through an international freight corridor",
    title: "South Africa and Zambia Agree to Pre-Arrival Customs Data Exchange: What Traders Should Know",
    excerpt: "South Africa’s SARS and Zambia’s ZRA have signed an interconnectivity agreement to exchange customs information before consignments reach the border. The initiative is designed to support risk assessment and data quality, but the announcement does not set a trader implementation date or new document requirement.",
    category: "Supply Chain",
    date: "Nov 30, 2026",
    dateISO: "2026-11-30",
    dateModifiedISO: "2026-11-30",
    autoPublished: true,
    readTime: "5 min",
    seoTitle: "South Africa–Zambia Customs Data Exchange 2026: Trader Guide | GTI",
    seoDescription: "SARS and Zambia’s ZRA signed a pre-arrival customs data exchange agreement. Understand its intended use, current limitations and practical preparation for regional shipments.",
    searchKeywords: [
      "South Africa Zambia customs data exchange 2026",
      "SARS ZRA customs interconnectivity agreement",
      "Southern Africa pre-arrival customs data",
      "Zambia South Africa logistics corridor",
      "SADC customs cooperation",
      "cross-border customs information exchange"
    ],
    byline: "Global Trade Intell Research Desk",
    content: [],
    sections: [
      {
        "id": "south-africa-zambia-agreement-announcement",
        "heading": "A new customs-to-customs interconnectivity agreement",
        "paragraphs": [
          "The South African Revenue Service (SARS) announced on 23 November 2026 that it had signed an interconnectivity agreement with the Zambia Revenue Authority (ZRA) on the preceding Friday. The arrangement is intended to let the two customs administrations exchange information electronically about consignments before goods reach the border. The authorities describe it as a step toward a regional, pre-arrival customs corridor.",
          "SARS says it signed a similar arrangement with the Malawi Revenue Authority on 30 July 2026. Engagement with Zimbabwe is advancing, while the Democratic Republic of Congo has been identified for possible future inclusion. The Zambia agreement is therefore part of a wider effort to connect customs administrations and support data-led controls in Southern Africa."
        ]
      },
      {
        "id": "south-africa-zambia-how-data-exchange-works",
        "heading": "What the arrangement is designed to support",
        "paragraphs": [
          "The authorities describe electronic exchange of customs information on consignments moving between the two customs territories. The intended uses include pre-arrival and post-arrival risk assessment, better targeting of inspections, improved reconciliation of export and import information, more reliable trade data and the possibility of pre-populated customs declarations. The stated objective is to help customs administrations identify issues earlier while allowing compliant consignments to move through controls more predictably.",
          "The arrangement is a customs cooperation and digitalisation development. It is not a new preferential tariff, a rules-of-origin concession or an announcement that customs inspections will be removed. The public announcements reviewed for this article do not specify an operational commencement date, the precise data fields to be exchanged or a new trader-facing filing procedure."
        ]
      },
      {
        "id": "south-africa-zambia-what-has-not-changed",
        "heading": "What traders should—and should not—assume",
        "paragraphs": [
          "Exporters, importers and carriers should not assume that a new declaration, permit or registration is already required solely because the agreement has been signed. Nor should businesses promise customers a particular reduction in border-clearing time: the authorities have described the system’s intended benefits but have not published a measured time saving or a trader implementation timetable.",
          "The value for traders will depend on how the customs administrations operationalise the exchange, how data is matched to declarations and how local border agencies communicate procedures. Existing customs, transit, licensing, product-control and origin requirements continue to apply unless the competent authorities announce a specific change."
        ]
      },
      {
        "id": "south-africa-zambia-trader-preparation",
        "heading": "Practical preparation for regional supply chains",
        "paragraphs": [
          "Businesses moving goods between South Africa and Zambia should maintain consistent commercial invoices, packing lists, transport documents, product descriptions, tariff classifications and origin information across export and import declarations. Freight forwarders and customs brokers should monitor instructions from SARS, ZRA and the relevant border agencies and confirm any new data requirements before changing shipment SOPs.",
          "Indian exporters using South African logistics routes to serve Zambian customers should discuss pre-arrival information and declaration consistency with their local importer and logistics provider. This is prudent preparation, not a new legal filing instruction. GTI can help review cross-border documentation and supply-chain compliance workflows."
        ]
      }
    ],
    faqs: [
      {
        "question": "When was the South Africa–Zambia customs agreement announced?",
        "answer": "SARS announced the interconnectivity agreement on 23 November 2026 and said it had been signed on the preceding Friday."
      },
      {
        "question": "Does the agreement create a new tariff or customs preference?",
        "answer": "No. The announcement describes electronic customs information exchange and risk-assessment cooperation. It does not announce a tariff concession or rules-of-origin preference."
      },
      {
        "question": "Is there a confirmed implementation date for traders?",
        "answer": "The public SARS and ZRA announcements reviewed for this article do not specify an operational commencement date or new trader-facing filing requirements."
      },
      {
        "question": "What should exporters do now?",
        "answer": "Maintain consistent shipment data across invoices, packing lists, transport documents and customs declarations, and monitor the competent customs authorities for operational instructions."
      }
    ],
    sources: [
      {
        "label": "South African Revenue Service — Connected customs corridor with Zambia, 23 November 2026",
        "url": "https://www.sars.gov.za/media-release/sars-advances-connected-customs-corridor-to-accelerate-trade-across-southern-africa/"
      },
      {
        "label": "Zambia Revenue Authority — SARS and ZRA sign customs-to-customs data exchange agreement, 26 November 2026",
        "url": "https://www.zra.org.zm/zra-sars-sign-customs-to-customs-data-exchange-agreement/"
      },
      {
        "label": "South African Government News Agency — Connected customs corridor across Southern Africa",
        "url": "https://www.sanews.gov.za/index.php/south-africa/sa-advances-connected-customs-corridor-accelerate-southern-africa-trade"
      },
      {
        "label": "GTI related article — Supply Chain Resilience: Lessons from 2025",
        "url": "https://www.globaltradeintell.com/insights/supply-chain-resilience-lessons"
      },
      {
        "label": "GTI services — Export-import logistics and compliance advisory",
        "url": "https://www.globaltradeintell.com/services"
      }
    ],
  }
];

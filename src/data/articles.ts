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
    seoTitle: "EU Anti-Dumping: Indian Steel & PVDF Export Rules | GTI",
    seoDescription: "Review the EU’s 9.5% anti-dumping duty on specified Indian cold-rolled steel and customs registration of Indian-origin PVDF, including scope and exporter actions.",
    searchKeywords: ["EU anti-dumping duty Indian steel 2026","EU cold-rolled steel anti-dumping 9.5%","EU PVDF anti-dumping investigation India","EU customs registration PVDF 2026","Indian steel exporters EU compliance","Indian PVDF exporters European Union"],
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
    title: "How to Select Emerging Export Markets: A Product-Led Framework",
    excerpt: "A product-led method for shortlisting export destinations using verified import demand, tariff access, compliance costs, logistics and buyer feasibility—without relying on unsupported country rankings.",
    category: "Market Trends",
    date: "Apr 10, 2026",
    dateISO: "2026-04-10",
    dateModifiedISO: "2026-12-21",
    autoPublished: true,
    readTime: "7 min",
    seoTitle: "How to Select Export Markets: A Product-Led Guide | GTI",
    seoDescription: "Shortlist export markets using product-level import demand, tariff access, standards, logistics, competition and buyer feasibility—not headline GDP rankings.",
    searchKeywords: ["export market selection","emerging export markets","product market research","HS code import demand analysis","export destination screening","market access tariffs and standards","international market entry assessment"],
    byline: "Global Trade Intell Research Desk",
    content: [],
    sections: [
      {
            "id": "start-with-product-and-capability",
            "heading": "Start with the product, not a country ranking",
            "paragraphs": [
                  "A useful export-market shortlist begins with the product the business can reliably supply. Define the product specification, end use, quality grade, packaging, production capacity and target price before comparing countries. Confirm the HS classification at the level needed for trade-data analysis; a broad chapter or four-digit code can combine products with very different demand and tariff treatment.",
                  "Next, establish which markets are realistically serviceable. Consider production scale, delivery lead time, shelf life where relevant, technical documentation, language, after-sales support and the ability to meet destination-market standards. A country with fast GDP growth is not automatically attractive for a particular product, and a large national import total does not prove that buyers are seeking a new supplier."
            ]
      },
      {
            "id": "measure-real-product-demand",
            "heading": "Measure demand with official product-level trade data",
            "paragraphs": [
                  "Use UN Comtrade to examine imports by reporter, partner and commodity over several comparable years. Review both value and quantity, the latest available period, unit-price movements, supplier concentration and the share of imports supplied by competing origins. Check whether the apparent increase reflects genuine volume growth, higher prices, re-exports, a one-off purchase or a change in reporting coverage.",
                  "The International Trade Centre’s Export Potential Map can provide an analytical indication of export potential using supply, demand and ease-of-trade factors. Treat modelled potential as a screening signal, not a forecast or evidence of a named buyer’s purchasing intention. Validate the data period, HS revision and country reporting gaps before comparing destinations."
            ]
      },
      {
            "id": "assess-market-access-and-cost",
            "heading": "Assess tariffs, rules of origin and non-tariff requirements",
            "paragraphs": [
                  "Check the destination’s applied MFN duty and any available preferential rate at the relevant tariff line. ITC Market Access Map can help compare tariffs, tariff-rate quotas, trade remedies and selected non-tariff measures. Where a trade agreement is relevant, verify its entry-into-force status, product-specific origin rule, proof-of-origin method and any exclusions. A signed or negotiated agreement is not the same as an operative preference.",
                  "Build a compliance map for the actual product: technical regulations, testing, labelling, packaging, food or plant-health controls, chemical restrictions, importer licensing and registration. Estimate landed cost by including freight, insurance, duties, taxes, brokerage, local handling, certification, financing and distribution margins. A tariff advantage can disappear when compliance or logistics costs are included."
            ]
      },
      {
            "id": "validate-commercial-feasibility",
            "heading": "Score the shortlist and validate buyers before committing",
            "paragraphs": [
                  "Compare candidate markets using a consistent scorecard: import demand and growth, competitive intensity, tariff and origin advantage, compliance effort, logistics reliability, payment risk, distributor availability and fit with the exporter’s capacity. Weight the factors according to the product and commercial strategy; document the data date and any missing information instead of creating a false precision score.",
                  "Finally, validate the shortlist through buyer and distributor research, trade-fair or procurement evidence, competitor checks, sample feedback and realistic payment terms. Import statistics identify flows, not importer identities or buying intent. GTI can help turn the data into a product-country shortlist and an evidence-led buyer-discovery plan before management allocates market-entry resources."
            ]
      }
],
    faqs: [
      {
            "question": "Is GDP growth enough to identify an attractive export market?",
            "answer": "No. Product-specific import demand, competition, tariff access, compliance costs, logistics and buyer feasibility are more directly relevant."
      },
      {
            "question": "How many years of trade data should be reviewed?",
            "answer": "Use several comparable years where available, while clearly stating the period and checking whether the latest data are complete and comparable."
      },
      {
            "question": "Does high import value mean that buyers are looking for new suppliers?",
            "answer": "No. Import values describe reported trade flows. They do not identify current buying intent, procurement contacts or an exporter’s likelihood of winning an order."
      },
      {
            "question": "Can a trade agreement guarantee a lower duty?",
            "answer": "No. The agreement must be in force and the product must meet the applicable tariff schedule, origin rule and documentation requirements."
      }
],
    sources: [
      {
            "label": "UN Comtrade — Official trade statistics by product and partner",
            "url": "https://comtradeplus.un.org/en/trade-statistics?freq=A"
      },
      {
            "label": "International Trade Centre — Export Potential Map and methodology",
            "url": "https://exportpotential.intracen.org/en/"
      },
      {
            "label": "ITC — Market Access Map: tariffs, quotas, trade remedies and non-tariff measures",
            "url": "https://www.macmap.org/en"
      },
      {
            "label": "WTO — Regional Trade Agreements Information System",
            "url": "https://rtais.wto.org/UserGuide/RTAIS_USER_GUIDE_EN.html"
      },
      {
            "label": "World Bank — Logistics Performance Index 2023",
            "url": "https://lpi.worldbank.org/"
      },
      {
            "label": "GTI Insights — Canada–India CEPA business preparation",
            "url": "https://www.globaltradeintell.com/insights/canada-india-cepa-negotiations-concluded-business-preparation-2026"
      },
      {
            "label": "GTI Services — Market research and market-access advisory",
            "url": "https://www.globaltradeintell.com/services"
      }
]
  },
  {
    slug: "understanding-new-eu-trade-regulations",
    image: euRegulationsImg,
    imageAvif: euRegulationsAvif,
    imageWebp: euRegulationsWebp,
    imageAlt: "EU trade regulation documents and an EU flag",
    title: "EU CBAM and EUDR: 2026–28 Compliance Update for Exporters",
    excerpt: "The EU's CBAM update covers the proposed downstream-products expansion and rules for deducting qualifying carbon prices paid outside the EU. EUDR preparation now includes two Commission repositories opened on 11 December 2026; exporters should distinguish enacted requirements from supporting reference tools.",
    category: "Trade Policy",
    date: "Apr 5, 2026",
    dateISO: "2026-04-05",
    dateModifiedISO: "2026-12-21",
    autoPublished: true,
    readTime: "8 min",
    seoTitle: "EU CBAM and EUDR 2026–28: Exporter Compliance Guide | GTI",
    seoDescription: "Review the EU CBAM downstream-products proposal, evidence-based deduction of qualifying third-country carbon prices and the EUDR legislation and certification repositories opened on 11 December 2026.",
    searchKeywords: [
  "EU CBAM downstream products 2028",
  "CBAM 417 products European Union",
  "CBAM carbon price deduction third country",
  "Regulation EU 2026/2498 carbon price paid",
  "EU EUDR legislation repository 2026",
  "EUDR certification schemes repository",
  "EUDR application dates 2026 2027 exporters",
  "EUDR traceability geolocation due diligence"
],
    byline: "Global Trade Intell Research Desk",
    content: [],
    sections: [
      {
        "id": "eu-cbam-december-2026-political-agreement",
        "heading": "CBAM: political agreement proposes 417 downstream products from 2028",
        "paragraphs": [
          "On 1 December 2026, the European Commission announced a political agreement to strengthen CBAM by adding 417 selected downstream products intensive in steel and aluminium and considered at risk of carbon leakage. The proposed application date is 1 January 2028.",
          "Selection criteria include carbon-related production cost of at least 5% of total cost, EU import volume of at least 10% of the market and production emissions of at least 150 kilotonnes. Selected products contain nearly 80% steel and aluminium on average. The Commission estimates annual affected imports could rise from €111 billion to €265 billion; these are estimates, not final trade data."
        ]
      },
      {
        "id": "eu-cbam-current-legal-status-and-exporter-preparation",
        "heading": "What exporters should do before the CBAM extension is enacted",
        "paragraphs": [
          "The agreement is not yet operative law. The European Parliament and Council must formally adopt the package; it enters into force 20 days after publication in the Official Journal. Treat the date and 417-product scope as proposed until the final text and annexes are published.",
          "Manufacturers should map EU Combined Nomenclature (CN) codes, steel and aluminium inputs, and suppliers able to evidence embedded emissions. Ask EU buyers for data formats and verification expectations; product descriptions alone cannot establish inclusion."
        ]
      },
      {
        "id": "eu-eudr-certification-repository-and-waste-guidance",
        "heading": "EUDR: a new certification-schemes repository and waste clarification",
        "paragraphs": [
          "On 11 December, the Commission announced that the EUDR repositories are open. The platform contains two repositories: one for relevant producing-country legislation and another for public and private certification, traceability and third-party verification schemes. These are reference tools contributed to by authorities and scheme owners; they do not transfer statutory due-diligence responsibility or make a certificate a substitute for the required due-diligence statement.",
          "The Commission also clarified the EUDR waste exemption for materials including wood residues, palm oil mill effluent, used cooking oil and palm fatty acid distillate (PFAD). Whether a material qualifies as waste depends on legal definitions and facts; a by-product is not automatically exempt."
        ]
      },
      {
        "id": "eu-eudr-covered-products-and-application-dates",
        "heading": "EUDR product scope, due diligence and application dates",
        "paragraphs": [
          "EUDR covers cattle, cocoa, coffee, oil palm, rubber, soya, wood and specified Annex I products. Operators must demonstrate deforestation-free status and legal production using due-diligence information that can include plot geolocation and the prescribed statement or declaration. Verify the current Annex I for each product.",
          "Commission application dates are 30 December 2026 for large and medium-sized operators and traders, and micro and small businesses already covered by the EU Timber Regulation; and 30 June 2027 for other micro and small enterprises. Products newly added to Annex I by the relevant delegated act apply from 30 December 2027. Confirm your legal role and product scope."
        ]
      },
      {
        "id": "eu-cbam-eudr-exporter-action-checklist",
        "heading": "A practical preparation checklist for exporters and suppliers",
        "paragraphs": [
          "For CBAM, classify EU CN codes, map metal inputs and obtain verifiable emissions data. For EUDR, map Annex I products, plot geolocation, suppliers, traceability and legality evidence. Confirm the EU importer's due-diligence responsibilities and documentation timetable.",
          "CBAM addresses carbon-related costs; EUDR addresses deforestation, legality and traceability. A sustainability certificate does not replace EUDR due diligence. GTI can help review EU product classification, market-access scope and supplier-document readiness."
        ]
      }
    ,
{
  "id": "eu-cbam-carbon-price-deduction-third-country-rules",
  "heading": "CBAM: how qualifying carbon prices paid outside the EU can be deducted",
  "paragraphs": [
    "With effect from 19 November 2026, Commission Implementing Regulation (EU) 2026/2498 sets out how an authorised EU CBAM declarant may account for a carbon price effectively paid in a non-EU country for the embedded emissions of imported goods. The rules cover emissions generated from 1 January 2026 and are intended to avoid charging twice for the same emissions. The deduction is not automatic and must be reflected in the annual CBAM declaration.",
    "The regulation permits a default-price route or a claim based on the actual net carbon price, supported by documentary evidence. Evidence can include allowance purchase or surrender records, compliance-unit records, tax invoices and official payment certificates. The installation operator must prepare a carbon-price report using the Commission's CBAM Registry template. The actual price is subject to independent certification. During 2026 and 2027, accredited CBAM verifiers can certify the evidence without additional EU national accreditation; from 2028, specific accreditation is required. From 1 February 2027, the certification report is issued in the CBAM Registry. Exporters should retain facility-level carbon-price, emissions and payment records and coordinate with their EU importer; a general environmental levy or energy charge does not automatically qualify."
  ]
}
    ],
    faqs: [
      {
        "question": "Has the EU already enacted the CBAM extension to 417 downstream products?",
        "answer": "Not as of 8 December 2026. The Commission announced a political agreement on 1 December; the European Parliament and Council must formally adopt the package before it enters into force."
      },
      {
        "question": "When is the proposed CBAM downstream-products extension due to start?",
        "answer": "The political agreement identifies 1 January 2028 as the proposed start date. The final adopted text and product annexes must be checked before treating the date and scope as operative law."
      },
      {
        "question": "Does an EUDR certification scheme certificate automatically prove compliance?",
        "answer": "No. The Commission's repository is an information resource. Operators remain responsible for the applicable due-diligence, geolocation, legality and deforestation-free requirements."
      },
      {
        "question": "When does the EUDR apply to large and small businesses?",
        "answer": "The Commission lists 30 December 2026 for large and medium-sized companies and micro and small companies already covered by the EU Timber Regulation, and 30 June 2027 for other micro and small enterprises. Newly added Annex I products have a 30 December 2027 application date."
      }
    ,
{
  "question": "Can an EU CBAM importer automatically deduct a carbon price paid in India or another third country?",
  "answer": "No. The deduction is not automatic. The declarant must use the default-price route or an actual-price claim supported by the required evidence and independent certification under Implementing Regulation (EU) 2026/2498."
}
    ],
    sources: [
      {
        "label": "European Commission — Political agreement on strengthening CBAM, 1 December 2026",
        "url": "https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_26_2634/IP_26_2634_EN.pdf"
      },
      {
        "label": "European Commission — EUDR Certification Schemes Repository and waste-exemption update, 4 December 2026",
        "url": "https://ec.europa.eu/newsroom/env/items/969786/en"
      },
      {
        "label": "European Commission — EU Deforestation Regulation: scope, due diligence and application dates",
        "url": "https://environment.ec.europa.eu/topics/forests/eu-deforestation-regulation-eudr_en"
      },
      {
        "label": "European Commission — CBAM information and implementation",
        "url": "https://taxation-customs.ec.europa.eu/carbon-border-adjustment-mechanism_en"
      },
      {
        "label": "GTI Insights — EU trade-defence measures affecting Indian steel and PVDF exporters",
        "url": "https://www.globaltradeintell.com/insights/eu-trade-defence-indian-steel-pvdf-exports-2026"
      },
      {
        "label": "GTI services — export-import consulting and trade-compliance advisory",
        "url": "https://www.globaltradeintell.com/services"
      }
    ,
{
  "label": "European Commission — CBAM rules on recognition of carbon prices paid in non-EU countries, 16 November 2026",
  "url": "https://taxation-customs.ec.europa.eu/news/cbam-commission-adopts-rules-recognition-carbon-prices-paid-non-eu-countries-2026-11-16_en"
},
{
  "label": "Commission Implementing Regulation (EU) 2026/2498 — deduction of carbon prices paid in third countries",
  "url": "https://eur-lex.europa.eu/eli/reg_impl/2026/2498/oj"
},
{
  "label": "European Commission — CBAM: Recent and upcoming developments, 17 December 2026",
  "url": "https://trade.ec.europa.eu/access-to-markets/en/news/recent-and-upcoming-developments-cbam-eu"
},
{
  "label": "European Commission — EUDR repositories opened, 11 December 2026",
  "url": "https://environment.ec.europa.eu/news/commission-opens-new-eudr-repositories-help-firms-prepare-2026-12-11_en"
}
    ]
  },
  {
    slug: "ai-transforming-trade-data-analysis",
    image: aiTradeDataImg,
    imageAvif: aiTradeDataAvif,
    imageWebp: aiTradeDataWebp,
    imageAlt: "Laptop showing trade analytics charts on a desk",
    title: "AI in Trade Data Analysis: Practical EXIM Uses and Controls",
    excerpt: "How exporters, importers and trade teams can use AI for trade-data analysis, document workflows and risk screening—while controlling HS-classification errors, data quality, privacy and human review.",
    category: "Technology",
    date: "Mar 28, 2026",
    dateISO: "2026-03-28",
    dateModifiedISO: "2026-12-21",
    autoPublished: true,
    readTime: "7 min",
    seoTitle: "AI in Trade Data Analysis: EXIM Uses and Risk Controls | GTI",
    seoDescription: "Explore practical AI uses in EXIM data and documents, with controls for HS-code quality, source verification, privacy, model errors and human review.",
    searchKeywords: ["AI in trade data analysis","AI for export import operations","trade data quality and analytics","HS classification AI limitations","AI buyer supplier due diligence","customs data document automation","human review AI trade compliance"],
    byline: "Global Trade Intell Research Desk",
    content: [],
    sections: [
      {
            "id": "where-ai-can-assist-exim-teams",
            "heading": "Where AI can assist export and import teams",
            "paragraphs": [
                  "AI tools can help trade teams organise information that is spread across customs datasets, tariff schedules, purchase orders, invoices, shipping documents, regulatory notices and supplier records. Appropriate uses include extracting fields from documents, translating product descriptions, grouping trade-flow data, identifying unusual values, summarising regulatory changes and preparing a first-pass list of potential supplier or market questions.",
                  "AI can also help compare large data tables or flag patterns for investigation, such as a sudden change in declared quantity, a mismatch between product descriptions and a tariff code, or a repeated delay on a route. These outputs are leads for human review, not proof of buyer demand, fraud, a legal breach or a future market movement."
            ]
      },
      {
            "id": "trade-data-quality-and-hs-classification",
            "heading": "Data quality and HS classification remain the foundation",
            "paragraphs": [
                  "An AI system cannot repair unreliable source data simply by producing a fluent explanation. Trade records may use different HS editions, product descriptions, units, partner-country conventions, customs procedures and reporting periods. Values can be affected by re-exports, freight and insurance treatment, confidentiality thresholds, revisions or missing reports. Compare like with like and record the source, extraction date, classification version and data limitations.",
                  "HS classification needs particular care. A model may suggest a code from a product description, but legal classification depends on the product’s objective characteristics, composition, function, notes, interpretative rules and the tariff schedule of the importing jurisdiction. Treat an AI-generated code as a research lead only. Verify it against official tariff material and obtain a binding or advance ruling where the applicable system and risk justify it."
            ]
      },
      {
            "id": "privacy-model-risk-and-human-review",
            "heading": "Protect confidential information and manage model risk",
            "paragraphs": [
                  "Export and import files can contain customer identities, supplier prices, bank details, shipment volumes, product formulas, contracts and personal data. Before using an AI tool, review its data-retention, access, training, regional-processing and deletion terms. Do not upload client or commercially sensitive records to a public tool unless the organisation has authority and appropriate safeguards. Apply least-privilege access and remove unnecessary personal or confidential fields.",
                  "Generative models can invent sources, misread tables, omit exceptions or present a proposal as an enacted rule. The World Customs Organization’s 2026 work on disruptive technologies stresses governance, organisational readiness and human oversight in customs technology adoption. OECD AI principles and NIST’s AI Risk Management Framework likewise support transparency, accountability, testing and ongoing risk management."
            ]
      },
      {
            "id": "implement-controlled-ai-pilots",
            "heading": "Start with a controlled pilot and measurable review",
            "paragraphs": [
                  "Choose one bounded workflow, define the approved source data and output format, and compare the AI result with a competent human baseline. Test accuracy on known examples, record omissions and false positives, measure time saved and set a threshold for mandatory escalation. Keep the original source document and an audit trail of the model, prompt, reviewer, correction and final decision.",
                  "Do not automate a customs declaration, origin claim, sanctions decision, licence determination, buyer approval or payment release solely on an AI response. Assign a qualified owner to verify legal and commercial decisions against current primary sources. GTI can help trade teams assess data sources, design review checks and use AI as an assistive layer without surrendering professional judgement."
            ]
      }
],
    faqs: [
      {
            "question": "Can AI determine the correct HS code for a product?",
            "answer": "It can suggest candidate headings from the supplied description, but the legal classification must be checked against the relevant tariff schedule, notes and product facts."
      },
      {
            "question": "Can AI identify genuine overseas buyers from import statistics?",
            "answer": "No. Trade-flow data can indicate market activity, but it does not by itself establish a named importer’s identity, current procurement intent or financial reliability."
      },
      {
            "question": "Is it safe to upload invoices and buyer data to an AI tool?",
            "answer": "Only after checking the tool’s data terms, access controls, retention and processing arrangements, and confirming that the organisation is authorised to share the information."
      },
      {
            "question": "Should AI output be used directly for customs or compliance decisions?",
            "answer": "No. It should support research and triage. A competent person must verify material decisions against current primary sources and the transaction facts."
      }
],
    sources: [
      {
            "label": "World Customs Organization — Study Report on Disruptive Technologies 2026",
            "url": "https://www.wcoomd.org/en/topics/facilitation/instrument-and-tools/tools/wco-study-report-on-disruptive-technologies-2026.aspx"
      },
      {
            "label": "OECD — AI Principles, updated in 2024",
            "url": "https://www.oecd.org/en/topics/ai-principles.html"
      },
      {
            "label": "NIST — AI Risk Management Framework Core: Govern, Map, Measure and Manage",
            "url": "https://airc.nist.gov/airmf-resources/airmf/5-sec-core/"
      },
      {
            "label": "GTI Insights — Verify an overseas buyer before exporting",
            "url": "https://www.globaltradeintell.com/insights/verify-overseas-buyer-before-exporting"
      },
      {
            "label": "GTI Insights — India’s IUPAC/CAS declaration requirement for 47 dual-use chemicals",
            "url": "https://www.globaltradeintell.com/insights/india-cbic-circular-56-2026-iupac-cas-47-dual-use-chemicals"
      },
      {
            "label": "GTI Services — Trade intelligence and advisory",
            "url": "https://www.globaltradeintell.com/services"
      }
]
  },
  {
    slug: "supply-chain-resilience-lessons",
    image: supplyChainImg,
    imageAvif: supplyChainAvif,
    imageWebp: supplyChainWebp,
    imageAlt: "Container port at golden sunset with cranes and a cargo ship",
    title: "Supply Chain Resilience: A Practical Risk-Management Guide",
    excerpt: "A practical exporter and importer framework for mapping supply-chain exposure, testing supplier and route alternatives, managing contractual risk and building measurable response plans.",
    category: "Supply Chain",
    date: "Mar 20, 2026",
    dateISO: "2026-03-20",
    dateModifiedISO: "2026-12-21",
    autoPublished: true,
    readTime: "7 min",
    seoTitle: "Supply Chain Resilience: Risk Management for Trade | GTI",
    seoDescription: "Map supplier, route, customs and payment risks. Build practical alternatives, contract safeguards and response triggers for more resilient export and import operations.",
    searchKeywords: ["supply chain resilience","export supply chain risk management","supplier diversification strategy","shipping route disruption planning","international logistics risk","trade continuity planning","supplier due diligence"],
    byline: "Global Trade Intell Research Desk",
    content: [],
    sections: [
      {
            "id": "map-supply-chain-exposure",
            "heading": "Map the supply chain beyond the direct supplier",
            "paragraphs": [
                  "Supply-chain resilience starts with a map of how a product reaches the customer: critical raw materials, direct and sub-tier suppliers, manufacturing sites, ports, carriers, border procedures, warehouses, payment flows and final distribution. Record which components have a single source, long replenishment time, limited substitutes or specialised certification. A tier-one supplier’s location alone may not reveal where the real dependency sits.",
                  "Assess risks that can interrupt or change the cost of trade, including geopolitical events, port or canal disruption, severe weather, labour action, cyber incidents, sanctions, customs changes, product recalls, quality failures, foreign-exchange movements and supplier liquidity. Segment products by criticality, value, margin, shelf life and replaceability so the response matches the commercial exposure."
            ]
      },
      {
            "id": "identify-alternatives-and-route-options",
            "heading": "Build realistic supplier, inventory and transport alternatives",
            "paragraphs": [
                  "Identify alternative suppliers and routes before a disruption occurs. Qualify substitute suppliers for specification, capacity, quality systems, origin, sanctions exposure, export controls, financial standing and delivery performance. A second supplier is not a genuine alternative if it depends on the same upstream factory, port, raw material or transport corridor as the first.",
                  "Evaluate alternate ports, carriers, inland corridors and shipment modes using transit-time variability, capacity, customs capability, insurance, handling risk and total landed cost. Consider targeted safety stock or a time buffer for critical inputs, rather than indiscriminate inventory increases. UNCTAD’s Review of Maritime Transport 2026 highlights how rerouting can maintain flows while lengthening voyages and raising costs; an alternative route therefore needs a tested cost and capacity assessment."
            ]
      },
      {
            "id": "contracts-finance-and-compliance-controls",
            "heading": "Make contracts, finance and compliance part of the plan",
            "paragraphs": [
                  "Review purchase and sales contracts for delivery windows, named places, Incoterms® 2020 responsibilities, force-majeure wording, notice obligations, substitute-port options, inspection, insurance, demurrage, cancellation rights and allocation of extra costs. Confirm whether the chosen cargo policy covers the risks that matter and whether exclusions, deductibles or war and strike clauses require separate attention.",
                  "Protect the payment chain as well as the physical shipment. Monitor buyer and supplier credit, concentration limits, currency exposure, working-capital needs and the effect of longer transit on cash conversion. Recheck product classification, origin, licences, sanctions and destination requirements when routes or counterparties change. A shipment rerouted through another country does not automatically change its origin or remove export-control and end-use obligations."
            ]
      },
      {
            "id": "monitoring-and-response-plan",
            "heading": "Use triggers, owners and review dates—not a static risk register",
            "paragraphs": [
                  "Create a short response plan for each material exposure. Define the event that triggers action, the person who decides, the information required, the alternate supplier or route, the approval needed and the maximum acceptable delay or cost. Useful triggers include a port closure notice, a carrier schedule change, a supplier financial warning, a sudden lead-time increase, a sanctions-list update or a customs-policy change.",
                  "Test the plan with realistic scenarios and record what failed: supplier capacity, alternative route availability, customer acceptance, financing, customs documentation or decision speed. Review the map after a material change and at a defined management interval. GTI can help exporters and importers assess country, counterparty, route and trade-compliance exposures as part of a documented continuity review."
            ]
      }
],
    faqs: [
      {
            "question": "Does supply-chain resilience mean holding more inventory?",
            "answer": "Not necessarily. It means understanding critical dependencies and choosing proportionate alternatives, which may include selective buffers, supplier options or route changes."
      },
      {
            "question": "Is a second supplier enough to remove single-source risk?",
            "answer": "No. Both suppliers may depend on the same upstream producer, port, raw material, country or carrier. Check the full dependency chain."
      },
      {
            "question": "Does rerouting a shipment change its country of origin?",
            "answer": "Usually not by itself. Origin depends on the applicable origin rules and production facts, not merely the transit route."
      },
      {
            "question": "How often should a supply-chain risk plan be reviewed?",
            "answer": "Review it after a material change or incident and at a defined management interval. Critical suppliers, routes and products may require more frequent monitoring."
      }
],
    sources: [
      {
            "label": "UNCTAD — Review of Maritime Transport 2026: Shipping risks and resilience",
            "url": "https://unctad.org/publication/review-maritime-transport-2026"
      },
      {
            "label": "World Bank — Logistics Performance Index 2023",
            "url": "https://www.worldbank.org/en/news/press-release/2023/04/21/world-bank-releases-logistics-performance-index-2023"
      },
      {
            "label": "OECD — Due Diligence Guidance for Responsible Business Conduct",
            "url": "https://www.oecd.org/en/publications/oecd-due-diligence-guidance-for-responsible-business-conduct_15f5f4b3-en.html"
      },
      {
            "label": "GTI Insights — EU DiversifyEU supply-chain and trade-defence proposal",
            "url": "https://www.globaltradeintell.com/insights/eu-diversifyeu-proposal-supply-chain-risk-trade-defence-2026"
      },
      {
            "label": "GTI Insights — South Africa–Zambia customs data exchange corridor",
            "url": "https://www.globaltradeintell.com/insights/south-africa-zambia-customs-data-exchange-corridor-2026"
      },
      {
            "label": "GTI Insights — Verify an overseas buyer before exporting",
            "url": "https://www.globaltradeintell.com/insights/verify-overseas-buyer-before-exporting"
      },
      {
            "label": "GTI Services — Trade intelligence and advisory",
            "url": "https://www.globaltradeintell.com/services"
      }
]
  },
  {
    slug: "asean-free-trade-agreements",
    image: aseanFtaImg,
    imageAvif: aseanFtaAvif,
    imageWebp: aseanFtaWebp,
    imageAlt: "Southeast Asian trade port town at golden hour with crates of goods",
    title: "ASEAN Trade Agreements: Tariffs, Rules of Origin and Form D",
    excerpt: "A practical guide to comparing ATIGA, ASEAN’s external trade agreements and RCEP, checking product-specific origin rules, and preparing the correct proof of origin before claiming a tariff preference.",
    category: "Market Trends",
    date: "Mar 12, 2026",
    dateISO: "2026-03-12",
    dateModifiedISO: "2026-12-21",
    autoPublished: true,
    readTime: "7 min",
    seoTitle: "ASEAN Trade Agreements: Tariffs and Origin | GTI",
    seoDescription: "Compare ATIGA, ASEAN+1 agreements and RCEP. Check product-specific tariffs, rules of origin and proof-of-origin requirements before claiming preferences.",
    searchKeywords: ["ASEAN trade agreements","ATIGA tariff preferences","ASEAN rules of origin","ASEAN Form D certificate of origin","RCEP tariff preferences","ASEAN+1 free trade agreements","preferential tariff eligibility"],
    byline: "Global Trade Intell Research Desk",
    content: [],
    sections: [
      {
            "id": "asean-agreements-not-one-tariff-system",
            "heading": "ASEAN trade preferences are not one common tariff schedule",
            "paragraphs": [
                  "ASEAN trade preferences are not one single tariff schedule. Intra-ASEAN goods trade is covered by the ASEAN Trade in Goods Agreement (ATIGA), while ASEAN also has separate agreements with external partners and participates in wider regional frameworks, including the Regional Comprehensive Economic Partnership (RCEP). The exporter’s product, origin and destination determine which instrument may be relevant.",
                  "A tariff preference is not automatic just because a shipment moves between ASEAN economies or an ASEAN member is involved. The importer must identify the applicable agreement, tariff line, staging category, exclusions and origin conditions. Some products may already face a low or zero most-favoured-nation rate, so a preference may offer little or no additional saving."
            ]
      },
      {
            "id": "compare-tariff-lines-and-origin-rules",
            "heading": "Compare tariff lines and product-specific rules of origin",
            "paragraphs": [
                  "Begin with the correct HS classification and then verify the importing country’s national tariff line. Compare the ordinary customs duty with the rates available under ATIGA, RCEP and any other agreement that can lawfully apply to the transaction. Use the ASEAN Tariff Finder and the ASEAN Trade Repository as starting points, then confirm current national schedules and customs instructions.",
                  "Next, read the product-specific rule of origin in the chosen agreement. Depending on the product, the test may involve wholly obtained status, a change in tariff classification, a regional value-content threshold or a specified manufacturing process. Cumulation can allow qualifying materials or processing from another party to count, but the conditions are agreement-specific. An origin rule under one FTA cannot simply be transferred to another."
            ]
      },
      {
            "id": "proof-of-origin-and-records",
            "heading": "Prepare the correct proof of origin and supporting records",
            "paragraphs": [
                  "For ATIGA, Form D is the recognised proof of origin for claiming the agreement’s preferential tariff treatment; electronic issuance and exchange arrangements may apply. Other ASEAN external agreements and RCEP use their own origin-certification or declaration procedures. Do not assume that one certificate, exporter registration or self-certification route is valid for every destination and agreement.",
                  "Keep the bill of materials, supplier declarations, production records, costing calculations, invoices and transport evidence needed to support the origin claim. Check the issuing authority, authorised exporter conditions, direct-consignment or non-alteration rules, validity period and data fields before dispatch. A certificate with an incorrect HS code, exporter name, origin criterion or invoice reference can delay clearance or cause a preference claim to be refused."
            ]
      },
      {
            "id": "exporter-importer-action-checklist",
            "heading": "A practical exporter and importer check before quoting",
            "paragraphs": [
                  "Before quoting, the seller and buyer should agree the product description and HS code, identify the actual country of origin, compare the relevant preference with the MFN rate, and confirm whether the product-specific origin rule can be met. The importer should also check any quota, safeguard, non-tariff measure, licensing or product-standard requirement that continues to apply despite a lower customs duty.",
                  "Where inputs are sourced across several countries, calculate the origin test using the agreement’s own definitions and retain the underlying evidence. Ask the customs broker or issuing body to confirm the required proof-of-origin format before the first shipment. GTI can support product-level market-access comparison and origin-document readiness where a business is assessing more than one ASEAN destination."
            ]
      }
],
    faqs: [
      {
            "question": "Does every ASEAN shipment qualify for a zero tariff?",
            "answer": "No. The applicable tariff line, product-specific rule of origin, proof-of-origin procedure and any exclusions or safeguards must all be checked."
      },
      {
            "question": "Is ATIGA the same as RCEP?",
            "answer": "No. They are separate agreements with different parties, tariff schedules and origin rules. Compare them for the specific product and destination."
      },
      {
            "question": "What is Form D used for?",
            "answer": "Form D is the proof of origin used for claims under ATIGA. Other agreements have their own certification or declaration procedures."
      },
      {
            "question": "Can materials from another country count towards origin?",
            "answer": "Possibly. Cumulation rules differ by agreement and product-specific rule, so verify the exact legal text and supplier evidence."
      }
],
    sources: [
      {
            "label": "ASEAN — Rules of Origin under ATIGA",
            "url": "https://asean.org/our-communities/economic-community/rules-of-origin/"
      },
      {
            "label": "ASEAN Trade Repository — official trade measures, tariffs and origin procedures",
            "url": "https://atr.asean.org/read/about-asean-trade-repository/22"
      },
      {
            "label": "ASEAN Tariff Finder — ATIGA agreement and Form D information",
            "url": "https://tariff-finder.asean.org/index.php?page=atiga"
      },
      {
            "label": "WTO Data Portal — Rules of Origin Facilitator",
            "url": "https://data.wto.org/dataset/ext_roo"
      },
      {
            "label": "GTI Insights — Singapore ATIGA e-Form D documentation update",
            "url": "https://www.globaltradeintell.com/insights/singapore-atiga-eformd-hardcopy-printing-ends-2027"
      },
      {
            "label": "GTI Insights — Canada–Indonesia CEPA tariff and origin checks",
            "url": "https://www.globaltradeintell.com/insights/canada-indonesia-cepa-entry-into-force-2026"
      },
      {
            "label": "GTI Services — International trade and compliance advisory",
            "url": "https://www.globaltradeintell.com/services"
      }
]
  },
  {
    "slug": "export-compliance-checklist",
    "title": "India Export Compliance Checklist: Registrations, Customs and the First Shipment",
    image: complianceChecklistImg,
    imageAvif: complianceChecklistAvif,
    imageWebp: complianceChecklistWebp,
    "imageAlt": "Export compliance checklist with pen and coffee under warm lamp light",
    "excerpt": "A practical, step-by-step guide to the registrations, customs, tax, banking, product controls and shipment records an Indian business should review before starting goods exports.",
    "category": "Compliance",
    "date": "Mar 5, 2026",
    "dateISO": "2026-03-05",
    "dateModifiedISO": "2026-12-14",
    "autoPublished": true,
    "readTime": "7 min",
    "seoTitle": "India Export Compliance Checklist for New Exporters | GTI",
    "seoDescription": "A practical India export checklist covering IEC, GST and LUT, ICEGATE, AD Code, RCMC, product permissions, shipping documents, RBI rules and post-shipment records.",
    "searchKeywords": [
      "India export compliance checklist",
      "new exporter registrations India",
      "DGFT IEC registration",
      "ICEGATE AD Code bank account",
      "GST LUT export India",
      "export documents India",
      "RCMC export benefits"
    ],
    "byline": "Global Trade Intell Research Desk",
    "content": [],
    "sections": [
      {
        "id": "business-and-iec",
        "heading": "1. Set up the exporting entity and obtain the IEC",
        "paragraphs": [
          "Confirm the legal name, constitution, PAN, registered address, authorised signatory and current account details of the business. The name and PAN data used across DGFT, GST, Customs, banking and commercial documents should be consistent. For export or import of goods, an Importer-Exporter Code (IEC) is generally required under the Foreign Trade Policy, subject to the specified exempt categories. The IEC is linked to the entity's PAN and is issued electronically by DGFT.",
          "After allotment, check the IEC profile and complete the prescribed annual electronic confirmation or update during the April–June period, even where details have not changed. A deactivated IEC can disrupt customs filings and foreign-trade processes. Exporters of services should assess the separate FTP rule: an IEC is required when seeking benefits under the Foreign Trade Policy, and other service-specific rules may apply."
        ]
      },
      {
        "id": "gst-and-msme",
        "heading": "2. Review GST, LUT and MSME status",
        "paragraphs": [
          "GST registration and export tax treatment depend on the entity's facts, the nature of supply and the applicable registration provisions. Exports are treated as zero-rated supplies under the IGST framework. A registered exporter choosing to export without payment of IGST must furnish a valid Letter of Undertaking in Form GST RFD-11 before making the relevant zero-rated supply, subject to the applicable eligibility conditions. The LUT is generally furnished for the financial year; do not assume that an earlier year's LUT remains valid.",
          "Udyam registration is not a universal customs precondition for exporting goods. It is a voluntary MSME formalisation route for eligible enterprises and may be useful for access to applicable MSME schemes and support. RCMC or another registration certificate is also conditional: it is required where the Foreign Trade Policy or a specific authorisation, benefit or concession requires it, subject to exemptions. Do not obtain registrations merely because they appear on a generic checklist."
        ]
      },
      {
        "id": "customs-and-bank-setup",
        "heading": "3. Prepare ICEGATE, bank and customs records",
        "paragraphs": [
          "Complete the customs-system registration needed for electronic export declarations and establish the appropriate roles for the exporter, customs broker and authorised signatories. Review AD Code and bank-account registration or mapping at the relevant port and for the relevant customs purpose, including any refund or incentive claim. Requirements can differ by location, export channel and scheme, so verify the current ICEGATE procedure rather than assuming that one registration automatically covers every port or purpose.",
          "Check the exporter name, IEC, PAN, bank account number, IFSC and AD Code against bank-issued evidence. Ensure that the account is capable of receiving export proceeds and that the bank has the correct entity details. The recent ICEGATE API-verification procedure does not remove the need to provide accurate bank and exporter information."
        ]
      },
      {
        "id": "product-and-market-permissions",
        "heading": "4. Check product policy and destination-market rules",
        "paragraphs": [
          "Before accepting an order, determine the correct HS classification and check India's current export policy for the product: free, restricted, prohibited or subject to conditions. Screen SCOMET controls, licensing, quotas, minimum export price, quality-control orders, mandatory testing, sanctions and other product-specific measures where relevant. An HS code alone does not establish whether a product is freely exportable or whether a particular certificate is required.",
          "Check the destination market's import requirements for the exact product, origin and end use. Depending on the goods, this may involve food safety, plant or animal health, chemical controls, labelling, packaging, technical standards, conformity assessment, registration, importer licensing or pre-shipment inspection. Confirm the buyer's ability to import and the required evidence before production or dispatch."
        ]
      },
      {
        "id": "documents-shipment",
        "heading": "5. Build the shipment-document and logistics file",
        "paragraphs": [
          "Prepare a written export order or contract covering product specification, quantity, price, currency, Incoterms® 2020 rule and named place, shipment window, inspection, insurance, payment method, claims and governing terms. Align the commercial invoice and packing list with the purchase order and actual cargo. Arrange the shipping bill, transport document, insurance, certificate of origin, inspection or health certificates and any licence or permit required for the product or destination.",
          "Choose the customs broker, carrier and port or airport route with sufficient time for any regulatory inspection. Confirm container, packaging, marking, dangerous-goods or temperature-control requirements where relevant. A certificate of origin should be selected only after the applicable agreement, origin rule and proof-of-origin procedure have been checked; shipping through a partner country does not change origin by itself."
        ]
      },
      {
        "id": "banking-incentives-records",
        "heading": "6. Manage payment, incentives and post-shipment compliance",
        "paragraphs": [
          "Agree the payment structure and assess counterparty and bank risk before shipment. Documentary credit, advance payment, documentary collection and open-account terms carry different risks. Have the authorised dealer bank confirm the current foreign-exchange reporting and realisation requirements. RBI's Foreign Exchange Management (Export and Import of Goods and Services) Regulations, 2026 and the related directions became effective on 1 October 2026, superseding earlier directions. Exporters should use the current regulations and bank instructions rather than rely on an old generic realisation-period summary.",
          "Check eligibility and current rates before claiming RoDTEP, drawback, RoSCTL or any other incentive. These are not automatic benefits for every product or shipment; classification, scheme conditions, declaration fields, time limits and current notifications matter. Reconcile shipping bills, export proceeds, bank realisation evidence, GST returns, LUT, refund claims and incentive credits. Retain the prescribed supporting records and resolve mismatches promptly."
        ]
      },
      {
        "id": "before-first-shipment",
        "heading": "Before the first shipment: a practical release check",
        "paragraphs": [
          "Do not treat this checklist as a universal list of mandatory registrations. The legal form of the exporter, product, destination, export route, scheme and payment arrangement determine which steps apply. Before cargo is handed to the carrier, confirm that the IEC and customs data are active; the correct export policy and HS classification have been checked; GST and LUT treatment is in place where required; the bank and AD Code details are verified for the relevant customs purpose; licences and certificates are valid; the buyer and payment terms have been reviewed; and the shipping documents match the actual goods.",
          "GTI can help businesses map the product and destination requirements, review buyer and supplier due diligence, check customs-document workflows and prepare a shipment-readiness plan. For a product- or country-specific review, use the existing GTI services page or contact route rather than relying on a generic checklist alone."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Is IEC mandatory for every Indian exporter?",
        "answer": "IEC is generally required for export or import of goods, subject to the exempt categories in the Foreign Trade Policy. For service exports, IEC is required when seeking Foreign Trade Policy benefits; the facts and applicable service rules should be checked."
      },
      {
        "question": "Is Udyam registration compulsory before exporting?",
        "answer": "No. Udyam is an MSME registration route, not a universal customs prerequisite for exporting goods. It may be useful for eligible enterprises seeking applicable MSME support."
      },
      {
        "question": "Must every exporter obtain an RCMC?",
        "answer": "No. RCMC or another registration certificate is required where the Foreign Trade Policy, an authorisation or a particular benefit/concession makes it applicable, subject to exemptions."
      },
      {
        "question": "Is LUT compulsory for every export?",
        "answer": "No. A registered person choosing to export zero-rated supplies without payment of IGST must furnish the applicable LUT before the supply, subject to the GST rules and eligibility conditions. Other tax treatment may apply."
      },
      {
        "question": "Does ICEGATE registration alone complete all export formalities?",
        "answer": "No. Exporters must also check product policy, destination-market rules, bank and AD Code requirements, shipping documents, payment compliance and any scheme-specific declarations."
      }
    ],
    "sources": [
      {
        "label": "DGFT — Foreign Trade Policy 2023, updated Chapter 2: IEC and RCMC provisions",
        "url": "https://content.dgft.gov.in/Website/dgftprod/9158887c-cdfb-4312-92f1-15eeb8e8aa70/%5BUPDATED%5D%20CHAPTER%202%20OF%20FTP.pdf"
      },
      {
        "label": "GST Portal — Filing Letter of Undertaking in Form GST RFD-11",
        "url": "https://tutorial.gst.gov.in/userguide/refund/Furnishing_of_Letter_of_Undertaking_for_Export_of_Goods_or_Services.htm"
      },
      {
        "label": "RBI — A.P. (DIR Series) Circular No. 20, 16 January 2026: Export and Import of Goods and Services",
        "url": "https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=13278&Mode=0"
      },
      {
        "label": "Udyam Registration — official MSME registration information",
        "url": "https://udyamregistration.gov.in/Important.aspx"
      },
      {
        "label": "ICEGATE — Bank Account Management User Manual",
        "url": "https://www.icegate.gov.in/sites/default/files/2024-11/User%20Manual-Bank%20Account%20Management%20v1.0.pdf"
      },
      {
        "label": "GTI Insights — ICEGATE AD Code and bank-account verification",
        "url": "https://www.globaltradeintell.com/insights/icegate-api-ad-code-incentive-account-verification-2026"
      },
      {
        "label": "GTI Insights — Overseas buyer verification before exporting",
        "url": "https://www.globaltradeintell.com/insights/verify-overseas-buyer-before-exporting"
      },
      {
        "label": "GTI Services — export-import compliance and documentation advisory",
        "url": "https://www.globaltradeintell.com/services"
      }
    ]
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
  {
    slug: "canada-canned-vegetable-safeguard-indian-exporters-2026",
    image: complianceChecklistImg,
    imageAvif: complianceChecklistAvif,
    imageWebp: complianceChecklistWebp,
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
    image: emergingMarketsImg,
    imageAvif: emergingMarketsAvif,
    imageWebp: emergingMarketsWebp,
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
    image: complianceChecklistImg,
    imageAvif: complianceChecklistAvif,
    imageWebp: complianceChecklistWebp,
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
    image: complianceChecklistImg,
    imageAvif: complianceChecklistAvif,
    imageWebp: complianceChecklistWebp,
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
    image: complianceChecklistImg,
    imageAvif: complianceChecklistAvif,
    imageWebp: complianceChecklistWebp,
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
    image: complianceChecklistImg,
    imageAvif: complianceChecklistAvif,
    imageWebp: complianceChecklistWebp,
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
    image: supplyChainImg,
    imageAvif: supplyChainAvif,
    imageWebp: supplyChainWebp,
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
  },
  {
    slug: "icegate-api-ad-code-incentive-account-verification-2026",
    image: complianceChecklistImg,
    imageAvif: complianceChecklistAvif,
    imageWebp: complianceChecklistWebp,
    imageAlt: "Export documentation and compliance checklist on a desk",
    title: "CBIC Introduces API-Based AD Code and Incentive Account Verification on ICEGATE",
    excerpt: "CBIC Circular 51/2026 introduces bank-API verification for AD Code and incentive bank account registration or modification on ICEGATE. Exporters should check whether their bank is integrated and retain the existing document route where it is not.",
    category: "Compliance",
    date: "Dec 7, 2026",
    dateISO: "2026-12-07",
    dateModifiedISO: "2026-12-07",
    autoPublished: true,
    readTime: "5 min",
    seoTitle: "ICEGATE AD Code Verification: CBIC Circular 51/2026 | GTI",
    seoDescription: "Understand CBIC Circular 51/2026 on API-based ICEGATE verification of AD Code and incentive bank accounts, the 30-bank integration and the document fallback.",
    searchKeywords: [
      "ICEGATE AD Code registration verification",
      "CBIC Circular 51/2026 Customs",
      "ICEGATE incentive bank account verification",
      "AD Code bank account modification exporters",
      "ICEGATE bank API integration",
      "Instruction 25/2023 Customs AD Code documents"
    ],
    byline: "Global Trade Intell Research Desk",
    content: [],
    sections: [
      {
        id: "cbic-icegate-api-verification-change",
        heading: "What CBIC changed on 1 December 2026",
        paragraphs: [
          "On 1 December 2026, the Central Board of Indirect Taxes and Customs (CBIC) issued Circular No. 51/2026-Customs introducing API-based verification for registration or modification of Authorised Dealer (AD) Code and incentive bank account details on ICEGATE. The change is intended to reduce manual handling where the exporter’s bank is connected to the customs system. It is an administrative process change, not a new export authorisation or a direction to re-register every existing account.",
          "CBIC states that the Directorate General of Systems has established direct API integration with 30 major banks and is working to connect additional banks. The circular does not publish the names of those 30 banks. Exporters should therefore confirm bank participation through current ICEGATE or DG Systems advisories rather than assume that their bank is already covered."
        ]
      },
      {
        id: "icegate-bank-api-validation",
        heading: "How the bank API verification works",
        paragraphs: [
          "When an integrated bank is selected, the exporter enters the bank account number and selects the Customs location. The system can electronically validate the account number, account-holder name, IFSC, AD Code where applicable, and the linkage of the account with the exporter’s IEC and PAN, to the extent supported by the bank API. Applications that pass the prescribed checks are approved automatically without manual approval by a Customs officer.",
          "This does not mean every application will be approved instantly. The automatic route depends on the bank being integrated and the submitted particulars passing the system’s validation. CBIC has not named the participating banks or specified a service-level approval time in this circular. A mismatch between the bank’s records and the exporter’s IEC/PAN details may still prevent successful validation and require correction."
        ]
      },
      {
        id: "non-integrated-banks-document-route",
        heading: "What happens if the bank is not integrated?",
        paragraphs: [
          "For banks not yet integrated with ICEGATE, CBIC expressly retains the document-based procedure under Instruction No. 25/2023-Customs dated 28 July 2023. That instruction specifies a bank authorisation letter containing the exporter, IEC, PAN, account-holder, account, AD Code/IFSC and bank-branch details, together with a cancelled cheque or a bank-endorsed latest bank statement, uploaded through e-Sanchit using a digital signature. Exporters should retain this route until ICEGATE confirms that their bank can use API verification."
        ]
      },
      {
        id: "exporter-action-checklist",
        heading: "Practical checks for exporters",
        paragraphs: [
          "Before submitting a fresh or modification request, reconcile the account-holder name, account number, IFSC, AD Code and IEC/PAN linkage with the bank. Confirm the correct Customs location in ICEGATE and check the application status after submission. If the bank is not integrated, prepare the documents prescribed by Instruction 25/2023 instead of repeatedly attempting the automated route. Do not treat the circular as a requirement to make a fresh application where existing registrations remain correct and no modification is needed.",
          "Exporters should also keep AD Code registration and incentive bank account registration distinct in their internal records: they serve related but different export-processing purposes and the circular covers registration/modification of both. For a wider shipment-readiness review, see GTI’s export compliance checklist and its trade-compliance and documentation advisory. Where an exporter is unsure which registration or bank record is incomplete, confirm the current ICEGATE status and obtain bank confirmation before changing the filing."
        ]
      }
    ],
    faqs: [
      {
        question: "What does CBIC Circular 51/2026 introduce?",
        answer: "It introduces API-based verification for registration or modification of AD Code and incentive bank account details on ICEGATE. Applications that pass the prescribed checks through an integrated bank API are approved automatically."
      },
      {
        question: "How many banks are integrated with ICEGATE?",
        answer: "The circular states that direct API integration has been established with 30 major banks. It does not name them; exporters should check current ICEGATE or DG Systems advisories."
      },
      {
        question: "What if my bank is not integrated with ICEGATE?",
        answer: "The existing document-based procedure under CBIC Instruction No. 25/2023-Customs dated 28 July 2023 continues to apply."
      },
      {
        question: "Do exporters need to re-register an existing AD Code or bank account?",
        answer: "The circular covers registration and modification. It does not direct exporters to submit fresh applications for existing registrations that remain correct and do not require modification."
      }
    ],
    sources: [
      {
        label: "CBIC Circular No. 51/2026-Customs dated 1 December 2026 — copy hosted by EEPC India",
        url: "https://info.eepcindia.org/files/1796206137.pdf"
      },
      {
        label: "CBIC Tax Information Portal — Circular No. 51/2026-Customs",
        url: "https://taxinformation.cbic.gov.in/view-pdf/1003363/ENG/Circulars"
      },
      {
        label: "CBIC Instruction No. 25/2023-Customs dated 28 July 2023 — Chennai Customs copy",
        url: "https://chennaicustoms.gov.in/wp-content/uploads/2024/12/cs-ins-25-2023-1.pdf"
      },
      {
        label: "ICEGATE — Indian Customs Electronic Gateway",
        url: "https://www.icegate.gov.in/"
      },
      {
        label: "GTI related guide — Export Compliance Checklist for New Exporters",
        url: "https://www.globaltradeintell.com/insights/export-compliance-checklist"
      },
      {
        label: "GTI services — Trade compliance and export-import documentation advisory",
        url: "https://www.globaltradeintell.com/services"
      }
    ],
  },
  {
    slug: "india-cpvc-resin-provisional-assessment-three-exporters-2026",
    image: complianceChecklistImg,
    imageAvif: complianceChecklistAvif,
    imageWebp: complianceChecklistWebp,
    imageAlt: "Industrial compliance paperwork and checklist for chemical import documentation",
    title: "India Orders Provisional Assessment of CPVC Resin from Three Named Exporters: What Importers Must Check",
    excerpt: "CBIC Notification 32/2026-Customs (ADD) requires provisional assessment and a customs-determined guarantee for covered CPVC resin imports exported by three named companies in Malaysia, Japan and Thailand. It does not cover every exporter in those countries.",
    category: "Compliance",
    date: "Dec 7, 2026",
    dateISO: "2026-12-07",
    dateModifiedISO: "2026-12-07",
    autoPublished: true,
    readTime: "6 min",
    seoTitle: "CPVC Imports: CBIC Provisional Assessment for 3 Exporters | GTI",
    seoDescription: "Understand CBIC Notification 32/2026 on CPVC resin exported by three named companies in Malaysia, Japan and Thailand, including guarantees and importer checks.",
    searchKeywords: [
      "Notification 32/2026-Customs ADD CPVC",
      "CPVC resin provisional assessment India",
      "CPVC anti-circumvention investigation 2026",
      "Sasia Chlorine Polymers EBC Corporation Sekisui",
      "CPVC imports Malaysia Japan Thailand",
      "DGTR CPVC anti-circumvention case AD/AC/006/2026"
    ],
    byline: "Global Trade Intell Research Desk",
    content: [],
    sections: [
      {
        id: "cpvc-notification-32-2026-what-changed",
        heading: "What CBIC Notification 32/2026 changes",
        paragraphs: [
          "On 5 December 2026, the Central Board of Indirect Taxes and Customs issued Notification No. 32/2026-Customs (ADD). It orders provisional assessment of specified imports of Chlorinated Polyvinyl Chloride (CPVC) Resin, whether or not further processed into compound, while an anti-circumvention investigation is pending. The measure follows DGTR's investigation into alleged circumvention of the anti-dumping duty applicable to CPVC resin originating in or exported from China PR and Korea RP through Malaysia, Japan and Thailand.",
          "The notification is an interim customs measure. It is not a final finding that circumvention has occurred, and it does not itself state a new anti-dumping duty rate for the covered shipments. The existing duty under Notification No. 15/2024-Customs (ADD), wherever applicable, continues according to that notification."
        ]
      },
      {
        id: "cpvc-three-exporters-covered",
        heading: "The notification is limited to three named exporters",
        paragraphs: [
          "The provisional-assessment direction is expressly limited to CPVC resin exported by M/s. Sasia Chlorine Polymers Sdn. Bhd. (Malaysia), M/s. EBC Corporation (Japan) and M/s. Sekisui Specialty Chemicals (Thailand) Co. Ltd. (Thailand). The notification states that its provisional-assessment measure does not apply to imports exported from those three countries by any other producer or exporter.",
          "Importers should therefore verify the actual exporter named in the commercial and shipping documents. Country of dispatch alone is not enough to determine whether this particular provisional-assessment direction applies. The product description must also match the product under investigation."
        ]
      },
      {
        id: "cpvc-guarantee-and-provisional-assessment",
        heading: "What provisional assessment and the guarantee mean",
        paragraphs: [
          "For imports covered by the notification, Customs is to carry out provisional assessment pending the outcome of the anti-circumvention investigation and the subsequent decision of the Central Government. The importer must furnish such guarantee as the proper officer considers appropriate to secure any anti-dumping duty that may become payable after the investigation and government decision.",
          "The notification does not prescribe one universal guarantee amount or a fixed new duty rate. The guarantee is determined by the proper officer for the relevant import. Importers should not describe the measure as an immediate final duty imposition, but should account for the provisional-assessment process and possible security requirement when planning clearance and cash flow."
        ]
      },
      {
        id: "cpvc-importer-documentation-checklist",
        heading: "Practical checks for CPVC importers and manufacturers",
        paragraphs: [
          "Before placing or clearing an order, match the supplier and exporter legal names against the three companies identified in the notification. Obtain the manufacturer's identity, manufacturing location, product description, processing details and origin evidence. Retain purchase orders, contracts, invoices, packing lists, bills of lading, production records and supplier declarations that explain the supply chain and any processing performed in the exporting country.",
          "Ask the customs broker to assess whether the consignment is within the notification's product and exporter scope, confirm the provisional-assessment and guarantee requirements with the assessing Customs formation, and check the continuing effect of the existing CPVC anti-dumping notification. Do not assume that routing through a country, or a certificate showing only the country of dispatch, resolves origin or anti-circumvention questions. GTI can help review supplier documentation and import-compliance controls for chemical supply chains."
        ]
      }
    ],
    faqs: [
      {
        question: "Does Notification 32/2026 apply to every CPVC shipment from Malaysia, Japan or Thailand?",
        answer: "No. The provisional-assessment direction is limited to imports exported by Sasia Chlorine Polymers Sdn. Bhd. in Malaysia, EBC Corporation in Japan and Sekisui Specialty Chemicals (Thailand) Co. Ltd. in Thailand. Other producers or exporters in those countries are expressly outside this notification's provisional-assessment direction."
      },
      {
        question: "Does Notification 32/2026 impose a final anti-dumping duty?",
        answer: "No. It orders provisional assessment pending the outcome of the anti-circumvention investigation and the Central Government's subsequent decision. It does not itself prescribe a new final duty rate."
      },
      {
        question: "What guarantee must an importer furnish?",
        answer: "The importer must furnish such guarantee as the proper Customs officer considers appropriate for any anti-dumping duty that may become payable following the investigation and the Central Government's decision. The notification does not set one fixed amount for all imports."
      },
      {
        question: "Does the existing CPVC anti-dumping duty stop applying?",
        answer: "No. Notification 32/2026 expressly clarifies that the anti-dumping duty imposed under Notification 15/2024-Customs (ADD), wherever applicable, continues to be levied and collected in accordance with that notification."
      }
    ],
    sources: [
      {
        label: "CBIC — Notification No. 32/2026-Customs (ADD), 5 December 2026",
        url: "https://taxinformation.cbic.gov.in/api/cbic-notification-msts/download/1010851/ENG"
      },
      {
        label: "DGTR — SETU notifications and case records, including CPVC anti-circumvention case AD/AC/006/2026",
        url: "https://setu.dgtr.gov.in/Notifications"
      },
      {
        label: "DGTR — Further extension of questionnaire-response deadline in CPVC anti-circumvention investigation, 5 November 2026",
        url: "https://dgtr.gov.in/sites/default/files/2026-11/Nofication%20QR%20Extension_CPVC.pdf"
      },
      {
        label: "GTI services — Import compliance and documentation advisory",
        url: "https://www.globaltradeintell.com/services"
      }
    ]
  },
  {
    slug: "cbic-project-import-scheme-instruction-25-2026-compliance-finalisation",
    image: supplyChainImg,
    imageAvif: supplyChainAvif,
    imageWebp: supplyChainWebp,
    imageAlt: "Industrial equipment and freight logistics supporting a large capital-goods project",
    title: "CBIC Tightens Project Import Compliance: Key Timelines under Instruction 25/2026-Customs",
    excerpt: "CBIC Instruction 25/2026 strengthens registration checks, project-contract monitoring, amendment controls and finalisation under Heading 9801. Importers should pay particular attention to the 15-day registration decision, six-month document deadline and 60-day finalisation timeline.",
    category: "Compliance",
    date: "Dec 7, 2026",
    dateISO: "2026-12-07",
    dateModifiedISO: "2026-12-07",
    autoPublished: true,
    readTime: "7 min",
    seoTitle: "Project Imports: CBIC Instruction 25/2026 Compliance Guide | GTI",
    seoDescription: "CBIC Instruction 25/2026 explains Project Import Scheme registration, amendments, monitoring and finalisation timelines for importers using Customs Heading 9801.",
    searchKeywords: [
      "CBIC Instruction 25/2026-Customs",
      "Project Import Scheme Heading 9801",
      "Project Import Regulations 1986 compliance",
      "Project import contract finalisation 60 days",
      "Project import registration 15 days",
      "Project import documents six months last consignment"
    ],
    byline: "Global Trade Intell Research Desk",
    content: [],
    sections: [
      {
        id: "project-import-instruction-25-2026-scope",
        heading: "Why CBIC issued Instruction 25/2026-Customs",
        paragraphs: [
          "On 2 December 2026, CBIC issued Instruction No. 25/2026-Customs on the Project Import Scheme under Heading 9801 of the Customs Tariff Act, 1975. The instruction directs Customs formations to strengthen registration scrutiny, monitoring of registered contracts and timely finalisation. It reinforces the need to administer project imports in accordance with the Project Imports Regulations, 1986 and the Board's earlier instructions and circulars.",
          "Heading 9801 is not a blanket concessional route for every capital-goods purchase. It covers eligible machinery, equipment, components and specified materials required for the initial setting up or substantial expansion of a qualifying project, subject to the statutory heading and prescribed registration and assessment conditions. Importers must establish project eligibility and the goods' relationship to the registered contract."
        ]
      },
      {
        id: "project-import-registration-timelines",
        heading: "Registration applications: completeness, deficiencies and the 15-day decision",
        paragraphs: [
          "The instruction requires the application and supporting documents to be scrutinised for completeness. Deficiencies are to be communicated through a single Deficiency Memo within 10 days of receipt. Letters to verify the Sponsoring Authority's recommendation and the genuineness of the Bank Guarantee are to be issued within three days where the required documents are available and the guarantee is in order; if verification is not completed within that period, it is treated as verified unless contradictory information is received.",
          "The decision on registration is to be conveyed within 15 days of receipt of the complete application. If the application is not decided within 15 days, the instruction provides that the project-import contract is deemed to have been registered, with the matter brought to the notice of the Principal Commissioner or Commissioner. Importers should retain proof of the complete submission date and all responses to a Deficiency Memo."
        ]
      },
      {
        id: "project-import-contract-monitoring-amendments",
        heading: "After registration: amendments, module mapping and Customs monitoring",
        paragraphs: [
          "A change in supplier, quantity, description or value of goods covered by a registered contract must be registered as an amendment before clearance of the goods affected by that change. Importers should not assume that an amended purchase order or invoice can be reconciled only at the contract-finalisation stage.",
          "Existing live contracts may be mapped in the Project Import Module, preferably within 60 days of the instruction, with registers reconciled against ICES data. Customs formations are directed to review registered contracts quarterly, identify contracts with no import activity for more than six months or approaching expiry, and monitor Bills of Entry monthly. Bills of Entry pending for more than three months are to be reviewed, with particular attention to cases pending for more than one year. Related-party flags are also to be checked, with qualifying cases referred to the Special Valuation Branch."
        ]
      },
      {
        id: "project-import-finalisation-documents-and-risk",
        heading: "Finalisation: six months for importer documents and 60 days for Customs",
        paragraphs: [
          "The importer must submit a statement detailing the goods imported, supported by documents evidencing their value and quantity and any other documents required by the proper officer, within six months from the date of Customs clearance for home consumption of the last consignment under the registered contract. An extension may be allowed on a written application; the decision and reasons must be recorded. If no further consignment is imported within six months after the last clearance, the project is treated as completed for the purpose of contract finalisation, with intimation to the importer and Sponsoring Authority.",
          "The contract is not to be finalised until the Installation Certificate and, where required, the Plant Site Verification Report have been received, verified and placed on record. CBIC directs that finalisation be completed within 60 days after receipt of complete documents, subject to the applicable statutory timelines for provisional assessment. Failure to provide the required documents within the prescribed or extended period can lead to enforcement of the Bond or Bank Guarantee and demand of duty, applicable interest and penalty. Importers should reconcile equipment received, installed and used against the registered contract before the deadline."
        ]
      }
    ],
    faqs: [
      {
        question: "Who should review CBIC Instruction 25/2026-Customs?",
        answer: "Importers with contracts registered or proposed to be registered under the Project Import Scheme, including manufacturers, infrastructure and power-project developers, EPC contractors and their customs brokers, should review the instruction with their project and compliance teams."
      },
      {
        question: "What is the registration decision timeline?",
        answer: "The decision is to be conveyed within 15 days after receipt of a complete application. The instruction provides for deemed registration if the application is not decided within that period, subject to the prescribed record and escalation process."
      },
      {
        question: "When must the importer submit documents for finalisation?",
        answer: "The importer must submit the prescribed statement and supporting documents within six months from Customs clearance for home consumption of the last consignment under the registered contract. An extension may be allowed on written application."
      },
      {
        question: "Is the 60-day period the importer's deadline to submit finalisation documents?",
        answer: "No. The importer's normal document-submission period is six months from the last consignment's home-consumption clearance. The 60-day period in the instruction is the timeline for Customs to complete contract finalisation after complete documents are received, subject to applicable statutory timelines."
      },
      {
        question: "What happens if a supplier or quantity changes after contract registration?",
        answer: "A change in supplier, quantity, description or value must be registered as an amendment under the Project Import Regulations before clearance of the goods covered by that change."
      }
    ],
    sources: [
      {
        label: "CBIC — Instruction No. 25/2026-Customs, 2 December 2026",
        url: "https://taxinformation.cbic.gov.in/api/cbic-instruction-msts/download/1000599/ENG"
      },
      {
        label: "India Code — Customs Tariff Act, 1975, First Schedule, Chapter 98 and Heading 9801",
        url: "https://www.indiacode.nic.in/bitstream/123456789/8774/1/a197551.pdf"
      },
      {
        label: "India Code — First Schedule, Chapter 98: Project Imports",
        url: "https://indiacode.ecourtsindia.com/customs-tariff/9801/"
      },
      {
        label: "GTI services — Import compliance and customs documentation advisory",
        url: "https://www.globaltradeintell.com/services"
      }
    ]
  },
  {
    slug: "india-antidumping-duty-chinese-flat-rolled-aluminium-2026",
    image: complianceChecklistImg,
    imageAvif: complianceChecklistAvif,
    imageWebp: complianceChecklistWebp,
    imageAlt: "Customs compliance checklist for imported industrial metal products",
    title: "India Continues Anti-Dumping Duty on Chinese Flat-Rolled Aluminium: Rates, Exclusions and Invoice Checks",
    excerpt: "Notification 31/2026-Customs (ADD) continues anti-dumping duty for five years on specified flat-rolled aluminium products under headings 7606 and 7607. The residual rate is USD 449 per metric tonne, while two named Chinese producers have conditional nil rates.",
    category: "Trade Policy",
    date: "Dec 7, 2026",
    dateISO: "2026-12-07",
    dateModifiedISO: "2026-12-07",
    autoPublished: true,
    readTime: "7 min",
    seoTitle: "India Aluminium Anti-Dumping Duty 2026: China, USD 449/MT | GTI",
    seoDescription: "Check India's five-year anti-dumping duty on Chinese flat-rolled aluminium under Notification 31/2026, including producer-specific nil rates, USD 449/MT residual duty and exclusions.",
    searchKeywords: [
      "Notification 31/2026-Customs ADD aluminium",
      "India anti-dumping duty Chinese aluminium 2026",
      "flat rolled aluminium 7606 7607 anti-dumping",
      "USD 449 per metric tonne aluminium duty",
      "Arconic Kunshan Granges Aluminium Shanghai nil duty",
      "Chinese aluminium imports manufacturer declaration India"
    ],
    byline: "Global Trade Intell Research Desk",
    content: [],
    sections: [
      {
        id: "aluminium-add-notification-31-2026",
        heading: "A five-year continuation under Notification 31/2026-Customs (ADD)",
        paragraphs: [
          "On 1 December 2026, the Ministry of Finance issued Notification No. 31/2026-Customs (ADD), continuing anti-dumping duty on specified Certain Flat Rolled Products of Aluminium falling under tariff headings 7606 and 7607 and originating in or exported from the People's Republic of China. The notification follows DGTR's sunset-review final findings dated 3 September 2026, which concluded that ending the existing measure was likely to lead to continuation or recurrence of dumping and injury.",
          "The 2026 notification supersedes Notification No. 68/2021-Customs (ADD), subject to the usual saving for things already done or omitted before supersession. The new duty applies for five years from publication in the Official Gazette unless revoked, superseded or amended earlier. Importers should use the new notification's table and product exclusions rather than rely on an old rate sheet."
        ]
      },
      {
        id: "aluminium-add-producer-specific-rates",
        heading: "The rate depends on origin, export country and producer",
        paragraphs: [
          "For Chinese-origin goods produced by Arconic (Kunshan) Aluminum Products Co., Ltd. or Granges Aluminium (Shanghai) Co., Ltd., the table specifies a nil rate where the goods are exported from any country, including China. For Chinese-origin goods from any other producer, the rate is USD 449 per metric tonne. A separate table row applies USD 449 per metric tonne to goods originating in a country other than China but exported from China, irrespective of producer.",
          "The nil rates for the two named producers are conditional. The importer must present a valid commercial invoice carrying a dated and signed declaration from an official of the issuing entity, identified by name and function, certifying that the quantity covered by the invoice was manufactured by the named producer in China. If that invoice declaration is not presented, the rate applicable to other producers applies. Customs retains its independent verification powers."
        ]
      },
      {
        id: "aluminium-add-product-exclusions",
        heading: "Check the product exclusions before calculating duty",
        paragraphs: [
          "The notification excludes specified products, including can-body stock and can-end stock used to make aluminium cans, aluminium foil up to 80 microns, specified clad products with compatible non-clad foil from 5 to 80 microns, lithograde aluminium coils wider than 1,150 mm, and colour-coated coils with thickness above 80 microns but below 120 microns.",
          "It also provides narrowly described exclusions for certain clad aluminium tube materials and aluminium fin strip imported by an actual user for specified radiator-tube, air-cooled-condenser or industrial dry-cooling uses. Those exclusions are conditional: at import, the importer must provide consistent commercial invoice and purchase-order descriptions, an end-use certificate supported by the customer or OEM specification or drawing, an undertaking to pay duty and applicable interest if the specified use is not met, and compliance with the Customs (Import of Goods at Concessional Rate of Duty or for Specified End Use) Rules, 2022."
        ]
      },
      {
        id: "aluminium-add-importer-action-checklist",
        heading: "What aluminium importers should verify before shipment and clearance",
        paragraphs: [
          "First, confirm that the goods match the notification's product description and are not within an exclusion. Then establish the country of origin separately from the country of export and identify the actual producer. Do not apply the nil rate merely because a supplier or trading company is located in a particular country. Obtain the prescribed manufacturer declaration on the commercial invoice before claiming the rate for Arconic (Kunshan) or Granges Aluminium (Shanghai).",
          "For the residual rate, calculate the exposure using the notified USD-per-metric-tonne amount and the exchange-rate rule in the notification; the duty is payable in Indian currency. Where a specialised actual-user exclusion is claimed, prepare the purchase order, invoice, OEM/customer specification, end-use certificate and undertaking before import. The tariff headings alone are not sufficient to decide coverage. GTI can help importers review classification, origin evidence and trade-remedy documentation."
        ]
      }
    ],
    faqs: [
      {
        question: "Which products are covered by Notification 31/2026-Customs (ADD)?",
        answer: "The measure covers specified Certain Flat Rolled Products of Aluminium falling under headings 7606 or 7607, subject to the product description and the exclusions stated in the notification."
      },
      {
        question: "What is the residual anti-dumping duty rate?",
        answer: "The notification specifies USD 449 per metric tonne for Chinese-origin goods from producers other than Arconic (Kunshan) Aluminum Products Co., Ltd. and Granges Aluminium (Shanghai) Co., Ltd., and for goods of non-Chinese origin exported from China."
      },
      {
        question: "Which producers have a nil rate?",
        answer: "Arconic (Kunshan) Aluminum Products Co., Ltd. and Granges Aluminium (Shanghai) Co., Ltd. have nil rates for Chinese-origin goods, regardless of export country, subject to presentation of the prescribed dated and signed commercial-invoice declaration."
      },
      {
        question: "Does the notification cover every aluminium foil product?",
        answer: "No. The notification expressly excludes aluminium foil up to 80 microns and other specifically described categories. Importers must compare the exact product specifications with the notification's coverage and exclusions."
      },
      {
        question: "How long does the continued duty remain in force?",
        answer: "The duty applies for five years from the date of publication in the Official Gazette unless it is revoked, superseded or amended earlier."
      }
    ],
    sources: [
      {
        label: "Government of India Gazette — Notification No. 31/2026-Customs (ADD), 1 December 2026",
        url: "https://egazette.gov.in/WriteReadData/2026/278349.pdf"
      },
      {
        label: "CBIC — Notification No. 31/2026-Customs (ADD), 1 December 2026",
        url: "https://taxinformation.cbic.gov.in/api/cbic-notification-msts/download/1010848/ENG"
      },
      {
        label: "DGTR — Final findings in sunset review of certain flat-rolled aluminium products from China, 3 September 2026",
        url: "https://dgtr.gov.in/sites/default/files/2026-09/Final_Hindi_FF_FRP_03.09.2026.pdf"
      },
      {
        label: "GTI services — Import compliance and customs due-diligence advisory",
        url: "https://www.globaltradeintell.com/services"
      }
    ]
  },
  {
    slug: "uk-coated-steel-anti-dumping-investigation-indian-exporters",
    image: complianceChecklistImg,
    imageAvif: complianceChecklistAvif,
    imageWebp: complianceChecklistWebp,
    imageAlt: "Trade-compliance checklist and documentation used to review product scope and customs exposure",
    title: "UK Coated-Steel Anti-Dumping Investigation: What Indian Exporters Must Check",
    excerpt: "The UK has begun registering specified coated-steel imports from India during a new anti-dumping investigation. Registration is not a final duty, but it creates a need for exporters and importers to review product scope, origin records and potential retrospective exposure.",
    category: "Trade Policy",
    date: "Dec 8, 2026",
    dateISO: "2026-12-08",
    dateModifiedISO: "2026-12-08",
    autoPublished: true,
    readTime: "5 min",
    seoTitle: "UK Coated-Steel Anti-Dumping: India Exporter Guide | GTI",
    seoDescription: "UK Notice 2026/34 registers specified coated-steel imports from India from 4 December. Check product scope, exclusions and potential retrospective duty exposure.",
    searchKeywords: [
      "UK coated steel anti-dumping investigation India",
      "Trade Remedies Notice 2026/34",
      "UK coated steel import registration",
      "Indian steel exports to UK 2026",
      "UK AD0098 coated steel investigation",
      "UK anti-dumping duty risk coated steel exporters"
    ],
    byline: "Global Trade Intell Research Desk",
    content: [],
    sections: [
      {
        "id": "uk-coated-steel-registration-what-changed",
        "heading": "What changed: investigation and import registration",
        "paragraphs": [
          "The UK Trade Remedies Authority (TRA) opened dumping investigation AD0098 on 2 December 2026 into specified coated-steel products originating in India, Taiwan, Türkiye and Vietnam. Notice 2026/34, published on 3 December, directs HM Revenue and Customs (HMRC) to register covered imports from 4 December. Registration is a procedural step in an ongoing investigation, not a final finding of dumping or injury and not a definitive anti-dumping duty.",
          "Two separate processes apply: HMRC registers import entries for covered goods; separately, businesses wishing to participate should register interest through the TRA's Trade Remedies Service by 17 December 2026. Exporters should not confuse the import-entry measure with the opportunity to participate in AD0098."
        ]
      },
      {
        "id": "uk-coated-steel-products-and-tariff-codes",
        "heading": "Which coated-steel products are covered?",
        "paragraphs": [
          "The case concerns certain flat-rolled non-alloy and alloy steel, excluding stainless steel, plated or coated with zinc and/or aluminium, whether pre-painted or not, and specified products painted, varnished or plastic-coated on at least one side. The notice lists UK Global Tariff codes mainly in headings 7210, 7212, 7225 and 7226. The detailed commodity-code list and product description control.",
          "Exclusions include specified sandwich panels used in building applications, qualifying zinc-dust-coated products, and products whose substrate has a metallic chromium or tin coating. A heading alone cannot decide coverage: compare grade, dimensions, coating, processing, exact UK code and the exclusion conditions."
        ]
      },
      {
        "id": "uk-coated-steel-retrospective-duty-exposure",
        "heading": "Registration is not a duty—but it can create future exposure",
        "paragraphs": [
          "Notice 2026/34 does not set a final anti-dumping rate. The investigation must conclude before a remedy can be recommended and implemented. The notice explains that, if a definitive remedy is applied to registered goods, duty may be chargeable for a period up to 90 days before provisional measures, subject to the UK legal conditions. This is a potential consequence, not an automatic charge on every shipment registered from 4 December.",
          "Exposure depends on whether goods fall within scope, the findings and any remedy imposed. UK importers should assess possible landed-cost exposure; Indian exporters should preserve product specifications, origin, cost and sales records and support official information requests."
        ]
      },
      {
        "id": "uk-coated-steel-exporter-action-checklist",
        "heading": "What Indian exporters and UK importers should do now",
        "paragraphs": [
          "Map each product to the complete description and code list. Record grade, width, thickness, coating type, pre-painting and further processing, and assess exclusions. Verify origin separately from dispatch country, and reconcile the Indian exporter's classification with the UK importer's declaration.",
          "Businesses wishing to participate should review the AD0098 case page and the 17 December 2026 registration-of-interest date. Preserve production, cost, invoice, volume, customer, product and origin records, and answer any TRA questionnaire only under official instructions. Discuss potential retrospective exposure in supply contracts and keep UK buyers updated. GTI can help review product scope, UK codes and export documentation."
        ]
      }
    ],
    faqs: [
      {
        "question": "Has the UK imposed a final anti-dumping duty on Indian coated steel?",
        "answer": "No. Notice 2026/34 requires HMRC to register specified imports during an ongoing investigation. It does not impose a final anti-dumping duty or announce a final rate."
      },
      {
        "question": "From when does HMRC register the covered imports?",
        "answer": "The notice takes effect and import registration applies from 4 December 2026."
      },
      {
        "question": "What is the 17 December 2026 date?",
        "answer": "The TRA invited affected businesses wishing to participate in the investigation to register their interest through the Trade Remedies Service by 17 December. This is separate from HMRC's registration of import entries."
      },
      {
        "question": "Can duties apply retrospectively?",
        "answer": "The notice says that, if a definitive remedy is implemented for registered goods, duties may be payable for a period up to 90 days before implementation of a provisional remedy, subject to the applicable UK legal conditions. This is not an automatic duty."
      }
    ],
    sources: [
      {
        "label": "UK Government — Trade Remedies Notice 2026/34: registration of coated-steel imports",
        "url": "https://www.gov.uk/government/publications/trade-remedies-notices-coated-steel-products-from-india-taiwan-turkey-and-vietnam-anti-dumping/trade-remedies-notice-202634-registration-of-imports-of-coated-steel-products-from-india-taiwan-turkey-and-vietnam"
      },
      {
        "label": "UK Trade Remedies Authority — AD0098 case file: Coated Steel Products from India, Taiwan, Türkiye and Vietnam",
        "url": "https://public-file.trade-remedies.service.gov.uk/case/ad0098"
      },
      {
        "label": "UK Government — TRA to investigate imported coated steel products, 3 December 2026",
        "url": "https://www.gov.uk/government/news/tra-to-investigate-imported-coated-steel-products"
      },
      {
        "label": "UK Legislation — Trade Remedies (Dumping and Subsidisation) (EU Exit) Regulations 2019",
        "url": "https://www.legislation.gov.uk/uksi/2019/449/contents"
      },
      {
        "label": "GTI services — export-import consulting and trade compliance advisory",
        "url": "https://www.globaltradeintell.com/services"
      }
    ]
  },
  {
    slug: "india-fish-harvested-beyond-territorial-waters-customs-rules-2026",
    image: supplyChainImg,
    imageAvif: supplyChainAvif,
    imageWebp: supplyChainWebp,
    imageAlt: "Maritime supply-chain and logistics documentation relevant to catch traceability",
    title: "India's Offshore Fish Harvests: New Customs Rules and Documentation from 2027",
    excerpt: "India has notified a customs framework for fish harvested by Indian-flagged fishing vessels beyond territorial waters. From 1 January 2027, duty treatment, foreign-port exports, sea transshipment and electronic catch documentation will depend on prescribed vessel, reporting and traceability conditions.",
    category: "Compliance",
    date: "Dec 8, 2026",
    dateISO: "2026-12-08",
    dateModifiedISO: "2026-12-08",
    autoPublished: true,
    readTime: "6 min",
    seoTitle: "India Offshore Fish Harvest Customs Rules 2027 | GTI",
    seoDescription: "India's offshore fish-harvest customs rules start 1 January 2027. Review duty-free conditions, foreign-port landing, transshipment and catch records.",
    searchKeywords: [
      "India offshore fish harvest customs rules 2027",
      "Notification 38/2026-Customs fish harvested",
      "Notification 100/2026-Customs NT fishing vessels",
      "Circular 52/2026-Customs fisheries",
      "Indian flagged fishing vessel customs documentation",
      "fish harvested beyond territorial waters India export"
    ],
    byline: "Global Trade Intell Research Desk",
    content: [],
    sections: [
      {
        "id": "india-offshore-fish-harvest-rules-effective-date",
        "heading": "A new customs framework starts on 1 January 2027",
        "paragraphs": [
          "The Ministry of Finance notified a customs framework for fish harvested beyond India's territorial waters by Indian-flagged vessels: Notification 38/2026-Customs (Rules), dated 1 December; Notification 100/2026-Customs (N.T.) (Regulations), dated 2 December; and CBIC Circular 52/2026-Customs (implementation), dated 2 December. The Rules and Regulations start on 1 January 2027.",
          "“Fish harvested” covers finfish, molluscs, crustaceans and seaweeds, including parts, but excludes marine mammals, reptiles and seabirds. The framework covers catch brought to India, catch landed at a foreign port and catch transferred at sea to an Indian-flagged mother vessel; it is not a general exemption for imported seafood or catch from foreign-flagged vessels."
        ]
      },
      {
        "id": "india-offshore-fish-harvest-duty-free-entry",
        "heading": "Conditions for bringing qualifying catch into India duty-free",
        "paragraphs": [
          "Duty-free entry into India is conditional. The prescribed Access Pass or Letter of Authorisation must be valid and furnished electronically where required; the Voyage Report or Catch Report must be filed; and the operator must declare that catch was not landed at a foreign port before arrival and was not purchased, transshipped or otherwise obtained from a foreign vessel. The fishing vessel must carry the required indigenous transponder or vessel-monitoring system.",
          "For catch transshipped at sea to an Indian-flagged mother vessel, an additional declaration applies: Form III for relevant EEZ catch or Schedule III for High Seas catch. Both vessels must meet the applicable monitoring requirements. Customs may conduct risk-based checks."
        ]
      },
      {
        "id": "india-offshore-fish-harvest-foreign-port-export",
        "heading": "When landing at a foreign port is treated as an export",
        "paragraphs": [
          "Where an Indian-flagged vessel lands qualifying offshore catch at a foreign port, it is treated as an export from India, subject to access or authorisation details, voyage or catch reporting, vessel-monitoring data, a Shipping Bill or export declaration, and evidence of landing. Acceptable evidence can include a competent foreign authority's landing certificate or receipt, an international cargo surveyor's certificate, or other evidence accepted by Customs. The documented landing date is treated as the export date.",
          "The same documentary chain applies where catch is transferred to an Indian-flagged mother vessel at sea and later landed abroad; the mother vessel's Shipping Bill and landing evidence must link to the applicable catch and transshipment records."
        ]
      },
      {
        "id": "india-offshore-fish-harvest-records-and-exclusions",
        "heading": "Electronic filing, exclusions and practical preparation",
        "paragraphs": [
          "The Regulations require electronic filing in the Customs Automated System. CBIC Circular 52 says data submitted through the Department of Fisheries' ReALCRaft portal or another fisheries platform can satisfy Customs filing where integrated with that system, reducing duplicate submissions. Voyage or Catch Reports are generally due immediately after each voyage unless Customs permits an extension.",
          "The Section 56A benefit is unavailable for catch transshipped to a foreign vessel or acquired from one. Retain supporting documents not filed electronically for five years from the entry declaration or Shipping Bill. Before 1 January, operators should assign responsibility for authorisations, voyage/catch reports, vessel monitoring, mother-vessel declarations and electronic submission. GTI can review customs-documentation workflows and export records."
        ]
      }
    ],
    faqs: [
      {
        "question": "When do the new fish-harvest customs Rules and Regulations take effect?",
        "answer": "Both Notification No. 38/2026-Customs and Notification No. 100/2026-Customs (N.T.) provide for commencement on 1 January 2027."
      },
      {
        "question": "Can all fish imported into India claim duty-free treatment under these Rules?",
        "answer": "No. The framework concerns fish harvested beyond India's territorial waters by Indian-flagged fishing vessels and imposes specific authorisation, voyage/catch reporting, declaration and vessel-monitoring conditions."
      },
      {
        "question": "What evidence is required when the fish is landed at a foreign port?",
        "answer": "The electronic Shipping Bill or export declaration must be supported by evidence of landing and its date. The Regulations identify a port landing certificate or receipt, an international cargo surveyor certificate, or other evidence accepted by Customs."
      },
      {
        "question": "What is required when fish is transshipped to an Indian-flagged mother vessel?",
        "answer": "The applicable Voyage or Catch Report and declaration are required. The mother vessel must also file Form III for relevant EEZ catch or Schedule III for High Seas catch, as applicable, with the required vessel-monitoring systems."
      },
      {
        "question": "Does the framework cover fish transshipped to a foreign vessel?",
        "answer": "No. The Rules deny the Section 56A benefit for catch transshipped to a foreign vessel or purchased, transshipped or otherwise acquired from a foreign vessel."
      }
    ],
    sources: [
      {
        "label": "Government of India Gazette — Notification No. 38/2026-Customs, 1 December 2026",
        "url": "https://egazette.gov.in/WriteReadData/2026/278352.pdf"
      },
      {
        "label": "CBIC — Notification No. 100/2026-Customs (N.T.), 2 December 2026",
        "url": "https://taxinformation.cbic.gov.in/view-pdf/1010849/ENG/Notifications"
      },
      {
        "label": "CBIC — Circular No. 52/2026-Customs, 2 December 2026",
        "url": "https://taxinformation.cbic.gov.in/view-pdf/1003364/ENG/Circulars"
      },
      {
        "label": "GTI services — export documentation and customs compliance advisory",
        "url": "https://www.globaltradeintell.com/services"
      },
      {
        "label": "GTI Insights — ICEGATE bank-account and AD Code verification",
        "url": "https://www.globaltradeintell.com/insights/icegate-api-ad-code-incentive-account-verification-2026"
      }
    ]
  },
  {
    "date": "Dec 14, 2026",
    "dateISO": "2026-12-14",
    "dateModifiedISO": "2026-12-14",
    "autoPublished": true,
    "byline": "Global Trade Intell Research Desk",
    "content": [],
    "slug": "canada-india-cepa-negotiations-concluded-business-preparation-2026",
    "title": "Canada–India CEPA Negotiations Concluded: What Businesses Should Prepare",
    "excerpt": "Canada and India concluded CEPA negotiations on 12 December 2026. The agreement is not yet signed or in force; businesses should prepare product, origin and market-entry data before tariff benefits become available.",
    "category": "Market Trends",
    image: emergingMarketsImg,
    imageAvif: emergingMarketsAvif,
    imageWebp: emergingMarketsWebp,
    "imageAlt": "World map and trade-planning desk representing Canada–India commercial opportunities",
    "seoTitle": "Canada–India CEPA: What Businesses Should Prepare | GTI",
    "seoDescription": "Canada and India concluded CEPA negotiations on 12 December 2026. Understand the next steps, sectors covered and practical preparation before the agreement enters into force.",
    "searchKeywords": [
      "Canada India CEPA concluded",
      "India Canada trade agreement 2026",
      "Canada India tariff preferences",
      "Canada India export opportunities",
      "Canada India rules of origin"
    ],
    "sections": [
      {
        "id": "what-has-been-concluded",
        "heading": "What has been concluded—and what has not",
        "paragraphs": [
          "Canada and India announced the conclusion of negotiations for a Comprehensive Economic Partnership Agreement (CEPA) on 12 December 2026, following seven negotiating rounds that formally began on 2 March 2026. The joint statement covers trade in goods, technical barriers to trade, sanitary and phytosanitary measures, services, temporary movement of natural persons, digital trade, investment promotion and economic cooperation. It also records sensitive areas, including India's agriculture and dairy interests and Canada's supply-management system.",
          "Negotiations being concluded does not mean that the agreement is already operational. The two governments said they would work towards signature in 2027. The Canadian government's status page currently states that the agreement is not in force and that its text and summary of negotiated outcomes will be published upon signature. Businesses should therefore continue using the customs tariffs, origin rules and regulatory requirements currently in force."
        ]
      },
      {
        "id": "commercial-scope",
        "heading": "Where commercial opportunities may emerge",
        "paragraphs": [
          "The official Indian government summary identifies value-added manufacturing, labour-intensive sectors, agriculture, fish and seafood, energy, critical minerals and industrial goods. It reports that Canada will eliminate tariffs on 97.77% of tariff lines covering 99.64% of trade value for Indian exports; 97.16% of tariff lines are to become duty-free upon entry into force. India will provide preferential access to Canada on 84% of tariff lines covering 96.6% of trade value. These are headline coverage figures, not a product-by-product tariff schedule; the actual rate and timing depend on the final product schedule and staging.",
          "The agreement may also matter to service providers, investors and firms building cross-border supply chains. However, the actual commercial effect will depend on tariff staging, product-specific rules of origin, exclusions, safeguards, regulatory chapters and implementation procedures that are not yet available in the published text."
        ]
      },
      {
        "id": "preparation-steps",
        "heading": "Practical preparation for exporters and importers",
        "paragraphs": [
          "Businesses should map their traded products to the correct HS classification in both markets, record current applied duty rates, and identify the products for which a preference could materially change landed cost. Manufacturers should document bill of materials, production steps, supplier declarations and input origins so they can test future product-specific rules of origin when the text is released. Importers should also review Canadian or Indian product standards, labelling, food safety, technical regulations and any licensing or quota conditions that may continue to apply.",
          "Do not quote a future preferential rate to customers or revise a contract on the assumption that CEPA benefits are available now. Build a scenario model using current tariffs and a separate provisional scenario that is clearly marked as unconfirmed. GTI can assist with product-level market screening, tariff comparison and origin-readiness reviews; the existing services page provides the relevant advisory scope."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Is the Canada–India CEPA in force?",
        "answer": "No. Negotiations concluded on 12 December 2026, but the governments are working towards signature in 2027. The Canadian government's status page states that the agreement is not in force."
      },
      {
        "question": "Can an Indian exporter claim CEPA duty preferences now?",
        "answer": "No. Existing tariff treatment continues until the agreement is signed, implemented and brought into force, with the applicable product-specific rules and procedures."
      },
      {
        "question": "Does the 96.6% figure mean all Canadian exports to India will become duty-free?",
        "answer": "No. It is the Canadian government's summary of expected preferential tariff treatment once the agreement is fully implemented. Product-level tariff schedules and staging details are not yet published."
      }
    ],
    "sources": [
      {
        "label": "Global Affairs Canada — Joint Statement on conclusion of Canada–India CEPA negotiations, 12 December 2026",
        "url": "https://www.international.gc.ca/trade-commerce/trade-agreements-accords-commerciaux/agr-acc/india-inde/cepa-apeg/2026-12-12-joint-statement.aspx?lang=eng"
      },
      {
        "label": "Global Affairs Canada — Canada–India CEPA status and implementation information",
        "url": "https://www.international.gc.ca/trade-commerce/trade-agreements-accords-commerciaux/agr-acc/india-inde/cepa-apeg/index.aspx?lang=eng"
      },
      {
        "label": "Press Information Bureau, Ministry of Commerce & Industry — India and Canada Successfully Conclude Negotiations for CEPA, 13 December 2026",
        "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2348984&lang=1&reg=3"
      },
      {
        "label": "GTI Insights — Canada–Indonesia CEPA: entry into force",
        "url": "https://www.globaltradeintell.com/insights/canada-indonesia-cepa-entry-into-force-2026"
      },
      {
        "label": "GTI Services — market research and trade advisory",
        "url": "https://www.globaltradeintell.com/services"
      }
    ],
    "readTime": "5 min"
  },
  {
    "date": "Dec 14, 2026",
    "dateISO": "2026-12-14",
    "dateModifiedISO": "2026-12-14",
    "autoPublished": true,
    "byline": "Global Trade Intell Research Desk",
    "content": [],
    "slug": "eu-diversifyeu-proposal-supply-chain-risk-trade-defence-2026",
    "title": "EU DiversifyEU Proposal: What Global Suppliers and Importers Should Watch",
    "excerpt": "The European Commission adopted the DiversifyEU package on 9 December 2026. It is a proposal to diversify strategic supply chains, accelerate trade-defence action and create a rapid-response tool—not a new tariff regime already in force.",
    "category": "Trade Policy",
    image: euRegulationsImg,
    imageAvif: euRegulationsAvif,
    imageWebp: euRegulationsWebp,
    "imageAlt": "EU trade policy documents and European Union flag on a desk",
    "seoTitle": "EU DiversifyEU Proposal: Supply-Chain Impact | GTI",
    "seoDescription": "Understand the EU's 9 December 2026 DiversifyEU proposals, including the diversification instrument, faster trade defence and ReadyEU response tool.",
    "searchKeywords": [
      "EU DiversifyEU proposal 2026",
      "EU supply chain diversification",
      "EU economic security trade policy",
      "EU trade defence reforms",
      "EU strategic dependencies suppliers"
    ],
    "sections": [
      {
        "id": "proposal-not-law",
        "heading": "A policy package, not an operative customs measure",
        "paragraphs": [
          "On 9 December 2026, the European Commission adopted the DiversifyEU package, presenting proposals intended to strengthen EU economic security and reduce high-risk dependencies in strategic supply chains. The package has three complementary strands: a Diversification Instrument, faster and more effective trade-defence action, and ReadyEU, a rapid-response framework that includes a proposed solidarity mechanism to mitigate Member States' exposure to escalatory economic measures.",
          "The Commission describes the package as a way to preserve open trade while reducing vulnerabilities. Its adoption by the Commission is not the same as final legislative approval or implementation. Businesses should not treat the announcement as an immediate new tariff, import ban, country-specific restriction or mandatory supplier-diversification obligation. The legislative proposals and any subsequent implementing measures must be followed separately."
        ]
      },
      {
        "id": "what-the-tools-could-do",
        "heading": "What the proposed instruments could mean",
        "paragraphs": [
          "The proposed Diversification Instrument would allow the Commission to identify high-risk dependencies, assess whether existing measures can address them and consider additional trade or policy tools where gaps remain. The Commission's factsheet lists possible responses such as tariff-rate quotas, export restrictions, financial support or funding restrictions, incentives for alternative sources of supply, demand aggregation, procurement preferences and partnerships with trusted international partners. The package also proposes changes to elements of the EU Single Market toolbox.",
          "The trade-defence strand is intended to make investigations and action faster and more effective. ReadyEU is designed to support a coordinated response to economic coercion or escalatory measures. The Commission says the approach is not aimed at one country or one sector; its stated focus is vulnerabilities and dependencies. The eventual scope will depend on the final legislative text, assessments and decisions taken under the proposed framework."
        ]
      },
      {
        "id": "supplier-and-buyer-actions",
        "heading": "What overseas suppliers and EU buyers should do now",
        "paragraphs": [
          "EU importers should map critical inputs by product, supplier, country of origin, alternative source, concentration risk and substitution lead time. Exporters selling into the EU should understand whether their products form part of a strategic supply chain, keep evidence of actual origin and production, and avoid assuming that a new sourcing relationship automatically qualifies for any future incentive or preference.",
          "Procurement teams should distinguish commercial diversification from rules-of-origin compliance. Routing goods through a third country does not by itself change origin. Businesses should monitor the Commission's legislative timetable, Council and European Parliament discussions, and any later product- or sector-specific measures. GTI can support supplier-country screening, trade-flow analysis and market-entry risk reviews; the existing services page explains the relevant advisory work."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Did DiversifyEU create new import duties on 9 December 2026?",
        "answer": "No. The Commission adopted a package of proposals. It is not an immediately operative tariff schedule or country-specific import restriction."
      },
      {
        "question": "Which sectors are covered?",
        "answer": "The Commission's approach focuses on high-risk strategic dependencies rather than naming one exclusive sector list in the announcement. Any future measure will need to be checked against its own legal scope."
      },
      {
        "question": "Can EU importers be required to diversify suppliers?",
        "answer": "The package proposes tools to promote diversification and address dependencies. Businesses should not assume that a general mandatory supplier-switching obligation already applies."
      }
    ],
    "sources": [
      {
        "label": "European Commission — DiversifyEU package press release, 9 December 2026",
        "url": "https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_26_2720/IP_26_2720_EN.pdf"
      },
      {
        "label": "European Commission — Questions and Answers on the DiversifyEU package",
        "url": "https://ec.europa.eu/commission/presscorner/api/files/document/print/en/qanda_26_2721/QANDA_26_2721_EN.pdf"
      },
      {
        "label": "European Commission — DiversifyEU factsheet, December 2026",
        "url": "https://ec.europa.eu/commission/presscorner/api/files/attachment/883275/Factsheet%20DiversifyEU.pdf"
      },
      {
        "label": "GTI Insights — EU CBAM and EUDR compliance update",
        "url": "https://www.globaltradeintell.com/insights/understanding-new-eu-trade-regulations"
      },
      {
        "label": "GTI Insights — EU trade-defence measures affecting Indian steel and PVDF",
        "url": "https://www.globaltradeintell.com/insights/eu-trade-defence-indian-steel-pvdf-exports-2026"
      },
      {
        "label": "GTI Services — market research and trade compliance advisory",
        "url": "https://www.globaltradeintell.com/services"
      }
    ],
    "readTime": "5 min"
  },
  {
    "date": "Dec 14, 2026",
    "dateISO": "2026-12-14",
    "dateModifiedISO": "2026-12-14",
    "autoPublished": true,
    "byline": "Global Trade Intell Research Desk",
    "content": [],
    "slug": "singapore-atiga-eformd-hardcopy-printing-ends-2027",
    "title": "Singapore to Stop Routine Hardcopy ATIGA Form D Printing from 1 January 2027",
    "excerpt": "Singapore Customs will stop routine hardcopy printing of ATIGA Form D at two designated centres from 1 January 2027. Traders should use the electronic Form D through the ASEAN Single Window for ATIGA preference claims.",
    "category": "Compliance",
    image: aseanFtaImg,
    imageAvif: aseanFtaAvif,
    imageWebp: aseanFtaWebp,
    "imageAlt": "Southeast Asian trade port and goods prepared for regional customs documentation",
    "seoTitle": "Singapore ATIGA Form D: Hardcopy Printing Ends 2027 | GTI",
    "seoDescription": "Singapore Customs will cease routine hardcopy ATIGA Form D printing from 1 January 2027. Learn the e-Form D process and the limited 48-hour downtime exception.",
    "searchKeywords": [
      "Singapore ATIGA Form D 2027",
      "Singapore e-Form D hardcopy printing",
      "ASEAN Single Window Form D",
      "ATIGA preferential tariff claim",
      "Singapore Customs Circular 16/2026"
    ],
    "sections": [
      {
        "id": "what-changes",
        "heading": "What changes from 1 January 2027",
        "paragraphs": [
          "Singapore Customs Circular No. 16/2026, dated 11 December 2026, confirms that the two designated printing centres—CrimsonLogic and the Singapore Aircargo Agents Association—will stop routine hardcopy printing of the ASEAN Trade in Goods Agreement (ATIGA) Form D from 1 January 2027. Traders should use the ATIGA electronic Form D exchanged through the ASEAN Single Window (ASW) for preferential tariff claims under ATIGA.",
          "This is an operational transition, not a new rule of origin or a change to product-specific tariff preferences. Singapore Customs says all ASEAN Member States have fully implemented electronic exchange of ATIGA Form D through the ASW since 1 January 2024. Circular No. 22/2023, updated on 29 January 2024, describes Singapore's electronic exchange procedures. The 2026 circular removes the routine hardcopy printing service after more than two years of full electronic implementation."
        ]
      },
      {
        "id": "limited-paper-fallback",
        "heading": "When a hardcopy may still be available",
        "paragraphs": [
          "The circular preserves a narrow contingency. If the ASW experiences sudden system downtime lasting 48 hours or more, Singapore Customs will arrange hardcopy printing at the two designated centres for the affected downtime period. Customs will publish a notice identifying the affected period and collection arrangements. Traders do not need to make a separate printing request under that arrangement.",
          "The temporary hardcopy process ends once the ASW is restored and fully operational. Only Form D declarations approved before the stated resumption time are eligible for collection under the downtime arrangement. Declarations approved at or after resumption must use the electronic channel. This is not a general alternative for traders who prefer paper documents."
        ]
      },
      {
        "id": "practical-trader-checklist",
        "heading": "What Singapore traders and ASEAN suppliers should check",
        "paragraphs": [
          "Exporters and declaring agents in Singapore should confirm that the relevant staff have access to the Customs eServices ATIGA e-Form D function, that the exporter has authorised its declaring agent where one is used, and that the approved Form D is correctly retrieved and transmitted to the importing ASEAN Member State. Importers should ensure that the electronic reference is available to the customs broker and is linked to the correct shipment and origin claim.",
          "Do not confuse ATIGA with the ASEAN–India Free Trade Agreement. ATIGA Form D is the proof-of-origin document for qualifying trade between ATIGA parties; Indian-origin goods do not become ATIGA-originating simply because they are shipped through Singapore. Indian traders should use the relevant agreement and certificate of origin for the actual origin and destination. GTI can review origin-document workflows and preference selection; the services page sets out the relevant support."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Can Singapore traders still obtain a routine printed ATIGA Form D after 1 January 2027?",
        "answer": "No. Routine printing at the two designated centres ceases from 1 January 2027. The circular retains hardcopy printing only for the specified ASW downtime contingency."
      },
      {
        "question": "What happens if the ASEAN Single Window is down?",
        "answer": "If sudden downtime lasts 48 hours or more, Singapore Customs will publish a notice and arrange hardcopy printing for the affected period. The arrangement ends when normal ASW operations resume."
      },
      {
        "question": "Does ATIGA Form D apply to Indian-origin goods exported to Singapore?",
        "answer": "No. ATIGA is the ASEAN Trade in Goods Agreement. Indian-origin goods must use the applicable India–Singapore or ASEAN–India preferential origin documentation, if eligible."
      }
    ],
    "sources": [
      {
        "label": "Singapore Customs — Circular No. 16/2026, cessation of hardcopy Form D printing",
        "url": "https://isomer-user-content.by.gov.sg/174/883a2252-4807-40e7-b8f8-c4f3a0b68129/Circular%2016_2026_Cessation%20of%20Form%20D%20printing.pdf"
      },
      {
        "label": "Singapore Customs — Circular No. 22/2023, amended 29 January 2024",
        "url": "https://www.customs.gov.sg/files/news-and-media/Circular_22_2023_amended__29_Jan_2024_.pdf"
      },
      {
        "label": "ASEAN Secretariat — ASEAN Single Window and ATIGA e-Form D",
        "url": "https://asean.org/asean-single-window/"
      },
      {
        "label": "GTI Insights — ASEAN Free Trade Agreements and rules of origin",
        "url": "https://www.globaltradeintell.com/insights/asean-free-trade-agreements"
      },
      {
        "label": "GTI Services — trade compliance advisory",
        "url": "https://www.globaltradeintell.com/services"
      }
    ],
    "readTime": "5 min"
  },
  {
    "date": "Dec 14, 2026",
    "dateISO": "2026-12-14",
    "dateModifiedISO": "2026-12-14",
    "autoPublished": true,
    "byline": "Global Trade Intell Research Desk",
    "content": [],
    "slug": "singapore-import-permit-validity-19-working-days-december-2026",
    "title": "Singapore Extends Most Import Permit Validity to 19 Working Days from 23 December",
    "excerpt": "Singapore Customs Circular 17/2026 extends the validity of most In-Payment and In-Non-Payment import permits from 9 to 19 working days for eligible permits approved on or after 23 December 2026.",
    "category": "Compliance",
    image: complianceChecklistImg,
    imageAvif: complianceChecklistAvif,
    imageWebp: complianceChecklistWebp,
    "imageAlt": "Import compliance checklist and customs documents on an office desk",
    "seoTitle": "Singapore Import Permit Validity: 19 Working Days | GTI",
    "seoDescription": "Singapore Customs Circular 17/2026 extends most In-Payment and In-Non-Payment import permits to 19 working days from 23 December 2026, subject to exclusions.",
    "searchKeywords": [
      "Singapore import permit validity 2026",
      "Singapore Customs Circular 17/2026",
      "TradeNet import permit validity",
      "Singapore In-Payment permit",
      "Singapore In-Non-Payment permit"
    ],
    "sections": [
      {
        "id": "new-validity-period",
        "heading": "What Singapore Customs has changed",
        "paragraphs": [
          "Singapore Customs Circular No. 17/2026, dated 14 December 2026, increases the validity period for most In-Payment and In-Non-Payment import permits from 9 working days to 19 working days, with effect from 23 December 2026. The revised period is calculated from the permit approval date. A working day means Monday to Friday, excluding public holidays.",
          "Eligible permits approved on or after 23 December 2026 will automatically receive the longer validity period. Singapore Customs states that traders and declaring agents do not need to submit a separate request to obtain the revised period. The change is intended to give businesses more time to complete importation activities after permit approval."
        ]
      },
      {
        "id": "important-exclusions",
        "heading": "Permits that are excluded",
        "paragraphs": [
          "The extension is not universal. Circular 17/2026 excludes short-payment permits; permits where the place of release is a licensed premise; In-Payment and In-Non-Payment permits under the Blanket (BKT) declaration type; and applications to extend an existing permit's validity. These categories continue to be governed by their applicable validity rules and procedures.",
          "Permit validity also depends on the goods, import purpose and place of release or receipt. Singapore Customs' general permit-validity webpage may continue to display the earlier 9-working-day baseline until it is updated. For permits approved on or after the effective date, traders should apply the new circular and verify the message type and exclusions rather than rely on an older summary table."
        ]
      },
      {
        "id": "operational-actions",
        "heading": "Actions for importers and declaring agents",
        "paragraphs": [
          "Importers should update internal permit-expiry calendars and broker instructions from 23 December, but should not assume that every permit receives 19 working days. Before planning delivery, warehouse release or duty payment, confirm the permit message type, approval date, release location and whether the declaration is a BKT or short-payment permit. Keep the permit and supporting commercial documents aligned with the actual cargo and customs declaration.",
          "Declaring agents should update checklists and automated reminders while preserving alerts for excluded permit types. The extension does not remove other import controls, competent-authority approvals, duty or GST obligations, or the need to comply with the conditions printed on the permit. Businesses should still apply for any necessary extension before the applicable permit expires. GTI can review import-documentation and clearance workflows for cross-border traders; the services page describes the relevant advisory support."
        ]
      }
    ],
    "faqs": [
      {
        "question": "When does the 19-working-day validity period begin?",
        "answer": "It applies to eligible In-Payment and In-Non-Payment import permits approved on or after 23 December 2026."
      },
      {
        "question": "Do traders need to apply for the longer validity?",
        "answer": "No. Eligible permits approved on or after 23 December 2026 receive the revised validity automatically."
      },
      {
        "question": "Are all Singapore import permits covered?",
        "answer": "No. Short-payment permits, permits with release at licensed premises, BKT declaration types and applications to extend permit validity are excluded."
      }
    ],
    "sources": [
      {
        "label": "Singapore Customs — Circular No. 17/2026, 14 December 2026",
        "url": "https://isomer-user-content.by.gov.sg/174/bdd2bf34-4b94-44bb-bd35-24f8b9d96de8/Circular_17_2026%20(Ver1).pdf"
      },
      {
        "label": "Singapore Customs — Permit Validity and Error Messages",
        "url": "https://www.customs.gov.sg/doing-business/import-operations/import-procedures/permit-validity-and-error-messages/"
      },
      {
        "label": "Singapore Customs — Obtain a Customs Import Permit",
        "url": "https://www.customs.gov.sg/doing-business/import-operations/import-procedures/obtain-a-customs-import-permit/"
      },
      {
        "label": "GTI Insights — Singapore ATIGA e-Form D transition",
        "url": "https://www.globaltradeintell.com/insights/singapore-atiga-eformd-hardcopy-printing-ends-2027"
      },
      {
        "label": "GTI Services — import compliance and documentation advisory",
        "url": "https://www.globaltradeintell.com/services"
      }
    ],
    "readTime": "5 min"
  },
  {
    "date": "Dec 14, 2026",
    "dateISO": "2026-12-14",
    "dateModifiedISO": "2026-12-14",
    "autoPublished": true,
    "byline": "Global Trade Intell Research Desk",
    "content": [],
    "slug": "australia-medium-risk-tissue-culture-inspection-remediation-2026",
    "title": "Australia Revises Inspection and Remediation Options for Medium-Risk Tissue Cultures",
    "excerpt": "Australia's DAFF IAN 208-2026 changes how officers may manage contamination or disease symptoms found in medium-risk tissue-culture consignments during on-arrival inspection.",
    "category": "Compliance",
    image: complianceChecklistImg,
    imageAvif: complianceChecklistAvif,
    imageWebp: complianceChecklistWebp,
    "imageAlt": "Plant import compliance checklist and inspection paperwork on a desk",
    "seoTitle": "Australia Tissue Culture Import Rules: IAN 208-2026 | GTI",
    "seoDescription": "Review Australia's 9 December 2026 changes to on-arrival inspection and remediation options for medium-risk tissue-culture consignments.",
    "searchKeywords": [
      "Australia tissue culture import rules 2026",
      "DAFF IAN 208-2026",
      "Australia nursery stock import inspection",
      "tissue culture media contamination Australia",
      "BICON tissue culture import conditions"
    ],
    "sections": [
      {
        "id": "scope-and-date",
        "heading": "Who is affected and when the change applies",
        "paragraphs": [
          "Australia's Department of Agriculture, Fisheries and Forestry (DAFF) issued Import Industry Advice Notice 208-2026 on 9 December 2026. It affects importers of live plants or nursery stock, customs brokers and departmental staff dealing with medium-risk tissue-culture consignments. The notice updates the options that a biosecurity officer may offer when media contamination or disease symptoms are detected during on-arrival inspection.",
          "From 9 December 2026, newly granted import permits include the revised import conditions. DAFF says active permits will not be varied to reflect the change. The department has also identified an annex containing guidance on management of biosecurity risk material that will be removed from BICON cases and permit conditions. Importers should therefore check the actual permit and current BICON case applicable to the species, plant form and country of export."
        ]
      },
      {
        "id": "remediation-options",
        "heading": "Options when contamination or disease symptoms are detected",
        "paragraphs": [
          "If growing-media contamination is identified and the inspecting biosecurity officer considers it appropriate, the officer may offer referral to a departmental plant pathologist, voluntary disposal of the affected containers, or re-export of the affected containers. The options are not an automatic right to choose any outcome; the officer decides whether remediation options are appropriate at the time of inspection.",
          "If disease symptoms are identified on plantlets, the officer may offer referral to a plant pathologist, voluntary disposal of the entire affected line, lot or variety, or re-export of that entire line, lot or variety. The affected unit is therefore broader where plant disease symptoms are involved than where media contamination is limited to containers. If expert advice is required, the consignment will be held pending further assessment."
        ]
      },
      {
        "id": "importer-preparation",
        "heading": "How importers should prepare",
        "paragraphs": [
          "Before shipment, importers should identify the correct scientific name and plant form, check the relevant BICON case, confirm that the species and pathway are permitted, and ensure that the supplier has met all pre-export inspection, phytosanitary, media and packaging conditions. Keep the import permit, invoice, packing list, phytosanitary certificate and supplier traceability records linked to each line and lot.",
          "Importers should also agree with overseas suppliers how affected containers or lines can be isolated and how disposal or re-export could be arranged if required. Do not interpret the revised remediation options as a relaxation of Australia's biosecurity conditions or a guarantee that a contaminated consignment will be released. GTI can assist with reviewing destination-country import requirements and supplier documentation; the services page outlines the relevant compliance advisory."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Does IAN 208-2026 guarantee that contaminated tissue cultures can be re-exported?",
        "answer": "No. A biosecurity officer may offer specified options where considered appropriate. The officer retains discretion, and the consignment may be held for specialist advice."
      },
      {
        "question": "Are existing import permits automatically amended?",
        "answer": "No. DAFF states that active permits will not be varied. Permits granted from 9 December 2026 include the revised conditions."
      },
      {
        "question": "Does the notice remove the need to check BICON?",
        "answer": "No. Importers must continue checking the BICON case for the exact species, plant form, origin and pathway, together with the conditions on the permit."
      }
    ],
    "sources": [
      {
        "label": "DAFF — IAN 208-2026: Changes to inspection procedures and remedial actions for medium-risk tissue culture consignments",
        "url": "https://www.agriculture.gov.au/biosecurity-trade/import/industry-advice/2026/208-2026"
      },
      {
        "label": "DAFF — Importing live plants (nursery stock)",
        "url": "https://www.agriculture.gov.au/biosecurity-trade/import/goods/plant-products/how-to-import-plants"
      },
      {
        "label": "DAFF — BICON Biosecurity Import Conditions",
        "url": "https://bicon.agriculture.gov.au/BiconWeb4.0/"
      },
      {
        "label": "GTI Insights — India export compliance checklist",
        "url": "https://www.globaltradeintell.com/insights/export-compliance-checklist"
      },
      {
        "label": "GTI Services — destination-market compliance advisory",
        "url": "https://www.globaltradeintell.com/services"
      }
    ],
    "readTime": "5 min"
  },
  {
    "date": "Dec 14, 2026",
    "dateISO": "2026-12-14",
    "dateModifiedISO": "2026-12-14",
    "autoPublished": true,
    "byline": "Global Trade Intell Research Desk",
    "content": [],
    "slug": "australia-group-appointments-import-cargo-inspections-2026",
    "title": "Australia Opens Group Appointments for Selected Imported Cargo Inspections",
    "excerpt": "DAFF Imported Food Notice 18-26, published 8 December 2026, allows eligible importers and brokers to request one appointment covering multiple rural-tailgate or personal-effects inspections through the Biosecurity Portal.",
    "category": "Supply Chain",
    image: supplyChainImg,
    imageAvif: supplyChainAvif,
    imageWebp: supplyChainWebp,
    "imageAlt": "Container port and cargo inspection logistics at an international terminal",
    "seoTitle": "Australia Group Cargo Inspection Appointments: DAFF 18-26",
    "seoDescription": "Learn which Australian cargo inspections qualify for group appointments, the myID and Biosecurity Portal requirements, and current booking limits.",
    "searchKeywords": [
      "Australia group cargo inspection appointments",
      "DAFF notice 18-26",
      "Australian Biosecurity Portal group appointments",
      "rural tailgate inspection Australia",
      "personal effects cargo inspection booking"
    ],
    "sections": [
      {
        "id": "new-appointment-option",
        "heading": "What the new group appointment option covers",
        "paragraphs": [
          "Australia's Department of Agriculture, Fisheries and Forestry published Imported Food Notice 18-26 on 8 December 2026, updating the implementation of group appointments under its Cargo Scheduling Policy. A group appointment lets an eligible organisation request multiple inspections in one booking. It is intended to help entities with medium or irregular volumes, including businesses needing additional inspections during temporary increases in import activity.",
          "The notice currently limits eligibility to rural tailgate inspections and personal-effects inspections for full-container-load and less-than-container-load consignments. It is not a general group-booking option for every commodity or inspection direction. Availability can vary by region and depends on departmental staff capacity."
        ]
      },
      {
        "id": "eligibility-and-booking",
        "heading": "Eligibility and how to submit a request",
        "paragraphs": [
          "Requests must be made through the Biosecurity Portal by a user signed in with Australia's myID digital identity. The organisation must have a valid inspection direction, the inspection type must be eligible, and the request must cover multiple consignments. DAFF's updated scheduling page states that the portal currently requires selection of at least two and no more than four eligible entry IDs, all at the same inspection location.",
          "The requester must provide a contact person at the inspection location and details of when all goods will be available. The department schedules the group for the next available slot within the location's operating hours; it may split a request into multiple bookings to enable timely attendance. Group requests cannot be made by email and are not available as To Meet or Overtime appointments."
        ]
      },
      {
        "id": "operational-controls",
        "heading": "Practical steps for importers, brokers and site operators",
        "paragraphs": [
          "Before using the group option, confirm that each consignment has a valid inspection direction, that the directions are eligible and at the same location, and that all goods can be presented together with the required documents and site support. Ensure a representative is available to assist the inspecting officer. Poor readiness can lead to cancellations, additional charges or clearance delays.",
          "At the time of the notice, users cannot yet view or manage group requests in the Biosecurity Portal home screen. Requests to modify the goods-available date or cancel must be made by email, and changes to location require cancellation and a fresh request. DAFF may expand eligible inspection types later, but future additions should not be assumed until formally announced. GTI can help importers review document readiness and border-clearance workflows; the services page explains the relevant support."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Which inspection types can use group appointments?",
        "answer": "The current eligible types are rural tailgate inspections and personal-effects inspections for full-container-load and less-than-container-load consignments."
      },
      {
        "question": "How many consignments can be included in one request?",
        "answer": "DAFF's updated scheduling page currently requires at least two and no more than four eligible entry IDs at the same inspection location."
      },
      {
        "question": "Can a broker request a group appointment by email?",
        "answer": "No. Group appointments must be requested through the Biosecurity Portal by a user with myID. Email is currently used for modification or cancellation requests."
      }
    ],
    "sources": [
      {
        "label": "DAFF — Imported Food Notice 18-26: Cargo Scheduling Policy group appointments",
        "url": "https://www.agriculture.gov.au/biosecurity-trade/import/goods/food/notices/ifn18-26"
      },
      {
        "label": "DAFF — Scheduling arrangements for imported cargo inspections",
        "url": "https://www.agriculture.gov.au/biosecurity-trade/import/arrival/clearance-inspection/cargo-scheduling-arrangements"
      },
      {
        "label": "Australian Government — Biosecurity Act 2015",
        "url": "https://www.legislation.gov.au/C2015A00061"
      },
      {
        "label": "GTI Insights — India export compliance checklist",
        "url": "https://www.globaltradeintell.com/insights/export-compliance-checklist"
      },
      {
        "label": "GTI Services — import documentation and compliance advisory",
        "url": "https://www.globaltradeintell.com/services"
      }
    ],
    "readTime": "5 min"
  },
  {
    "date": "Dec 14, 2026",
    "dateISO": "2026-12-14",
    "dateModifiedISO": "2026-12-14",
    "autoPublished": true,
    "byline": "Global Trade Intell Research Desk",
    "content": [],
    "slug": "india-cbic-circular-56-2026-iupac-cas-47-dual-use-chemicals",
    "title": "India Makes IUPAC Name and CAS Number Mandatory for 47 Dual-Use Chemicals from 10 January 2027",
    "excerpt": "CBIC Circular 56/2026-Customs requires the IUPAC name and CAS number in Bills of Entry and Shipping Bills for 47 listed dual-use chemicals filed from 10 January 2027; self-undertakings will not be accepted.",
    "category": "Compliance",
    image: complianceChecklistImg,
    imageAvif: complianceChecklistAvif,
    imageWebp: complianceChecklistWebp,
    "imageAlt": "Chemical trade compliance checklist and shipment documentation on a desk",
    "seoTitle": "CBIC 56/2026: IUPAC & CAS for 47 Chemicals | GTI",
    "seoDescription": "From 10 January 2027, importers and exporters must declare IUPAC names and CAS numbers for 47 listed dual-use chemicals in Indian customs declarations.",
    "searchKeywords": [
      "CBIC Circular 56/2026 Customs",
      "IUPAC name CAS number customs India",
      "47 dual-use chemicals India",
      "Chemical Weapons Convention Act customs",
      "Bill of Entry Shipping Bill CAS number"
    ],
    "sections": [
      {
        "id": "new-declaration-requirement",
        "heading": "What Circular 56/2026 requires",
        "paragraphs": [
          "CBIC Circular No. 56/2026-Customs, dated 10 December 2026, introduces mandatory declaration of the IUPAC name and Chemical Abstracts Service (CAS) number for goods corresponding to 47 chemicals listed in its annexure under the Chemical Weapons Convention framework. For imports, both identifiers must be declared in the Bill of Entry. For exports, they must be declared in the Shipping Bill. They are additional to the existing goods description and other particulars.",
          "The requirement applies to all Bills of Entry and Shipping Bills filed on or after 10 January 2027. The annexure identifies each chemical by its CAS number, chemical name, CWC schedule and HS code. The circular directs the Directorate General of Systems and Data Management to make the necessary Customs Automated System changes by the same date."
        ]
      },
      {
        "id": "no-self-undertaking",
        "heading": "No non-availability undertaking for the 47 listed chemicals",
        "paragraphs": [
          "The important change is that the self-undertaking provision in paragraph 4.2 of Circular No. 23/2023-Customs, which addressed cases where CAS or IUPAC details were unavailable for certain goods, will not apply to the 47 chemicals in the new annexure. Importers and exporters cannot replace the required identifiers with a self-undertaking for those chemicals.",
          "Circulars 15/2023-Customs and 23/2023-Customs continue to apply to other goods within their respective scope. For the 47 listed chemicals, Circular 56/2026 prevails to the extent of any inconsistency. The new requirement concerns customs declaration particulars; it does not by itself replace any separate licensing, CWC, SCOMET, end-use, safety or other regulatory requirement that may apply to a product or transaction."
        ]
      },
      {
        "id": "pre-shipment-readiness",
        "heading": "What chemical traders should do before the effective date",
        "paragraphs": [
          "Importers and exporters should screen product master data against the complete 47-item annexure using both the chemical identity and CAS number. Do not rely only on a commercial trade name, supplier catalogue description or HS code. Ask suppliers and manufacturers to confirm the exact chemical identity, CAS number and IUPAC name, and reconcile those details with specifications, safety data sheets and technical records before the customs filing is prepared.",
          "Customs brokers should update product masters and declaration templates, test the relevant additional-qualifier fields and establish an escalation process for mismatches. Procurement teams should request complete chemical identifiers before confirming shipment dates for filings on or after 10 January. GTI can review customs-documentation and product-description controls for importers and exporters; the services page describes the relevant compliance advisory."
        ]
      }
    ],
    "faqs": [
      {
        "question": "When does Circular 56/2026 become mandatory?",
        "answer": "It applies to Bills of Entry and Shipping Bills filed on or after 10 January 2027 for goods corresponding to the 47 chemicals in the annexure."
      },
      {
        "question": "Can a trader submit a self-undertaking if the supplier cannot provide the CAS number?",
        "answer": "No. The self-undertaking provision in paragraph 4.2 of Circular 23/2023-Customs does not apply to the 47 chemicals covered by Circular 56/2026."
      },
      {
        "question": "Does the circular apply to every chemical import or export?",
        "answer": "No. The new mandatory IUPAC and CAS declaration applies to goods corresponding to the 47 chemicals listed in the annexure. Earlier circulars continue to apply to other goods within their scope."
      }
    ],
    "sources": [
      {
        "label": "CBIC — Circular No. 56/2026-Customs, 10 December 2026",
        "url": "https://taxinformation.cbic.gov.in/view-pdf/1003367/ENG/Circulars"
      },
      {
        "label": "India Code — Chemical Weapons Convention Act, 2000",
        "url": "https://upload.indiacode.nic.in/showfile?actid=AC_CEN_35_55_00002_200034_1517807323290&filename=a2000-34.pdf&type=actfile"
      },
      {
        "label": "OPCW — Online Scheduled Chemicals Database",
        "url": "https://www.opcw.org/resources/declarations/online-scheduled-chemicals-database"
      },
      {
        "label": "GTI Insights — India export compliance checklist",
        "url": "https://www.globaltradeintell.com/insights/export-compliance-checklist"
      },
      {
        "label": "GTI Services — customs and trade compliance advisory",
        "url": "https://www.globaltradeintell.com/services"
      }
    ],
    "readTime": "6 min"
  },
  {
    "date": "Dec 14, 2026",
    "dateISO": "2026-12-14",
    "dateModifiedISO": "2026-12-14",
    "autoPublished": true,
    "byline": "Global Trade Intell Research Desk",
    "content": [],
    "slug": "india-raw-sugar-trq-import-deadline-extended-march-2027",
    "title": "India Extends Raw Sugar TRQ Import Window to 31 March 2027 and Adds Domestic Sale Condition",
    "excerpt": "Customs Notification 39/2026 extends the import timeline under the existing raw sugar tariff-rate quota to 31 March 2027 and requires quota-imported raw sugar to be refined and sold domestically by 30 September 2027.",
    "category": "Trade Policy",
    image: emergingMarketsImg,
    imageAvif: emergingMarketsAvif,
    imageWebp: emergingMarketsWebp,
    "imageAlt": "Global commodity trade planning desk with a world map and shipment documents",
    "seoTitle": "India Raw Sugar TRQ: Deadline Extended to March 2027",
    "seoDescription": "India's Customs Notification 39/2026 extends the raw sugar TRQ import deadline to 31 March 2027 and adds a 30 September 2027 domestic conversion and sale condition.",
    "searchKeywords": [
      "India raw sugar TRQ 2026",
      "Customs Notification 39/2026",
      "raw sugar import deadline March 2027",
      "raw sugar tariff rate quota India",
      "raw sugar refining sale deadline"
    ],
    "sections": [
      {
        "id": "what-notification-changes",
        "heading": "Two changes to the existing raw sugar TRQ",
        "paragraphs": [
          "Ministry of Finance Notification No. 39/2026-Customs, dated 10 December 2026, amends the existing exemption framework in Notification No. 30/2026-Customs dated 21 August 2026 for raw sugar imported under the tariff-rate quota (TRQ). It makes two changes: the import timeline previously ending on 31 December 2026 is extended to 31 March 2027, and a new condition is inserted requiring raw sugar imported against the TRQ to be converted into white or refined sugar and sold in the domestic market by 30 September 2027.",
          "The notification is an amendment to an existing scheme, not a new general duty-free entitlement for all raw sugar imports. Importers must continue to satisfy the original notification's eligibility, quota, documentation and other conditions, together with the new conversion and domestic-sale requirement."
        ]
      },
      {
        "id": "business-implications",
        "heading": "What the additional condition means for import planning",
        "paragraphs": [
          "The extended import window gives eligible participants more time to bring raw sugar under the TRQ framework, but it also creates a downstream compliance milestone. A trader relying on the exemption should be able to demonstrate that the imported raw sugar was processed into white or refined sugar and sold in the domestic market by the specified deadline. A purchase order, import bill or refinery contract alone does not prove completion of the required domestic sale.",
          "Importers should check the original notification and the current quota allocation or authorisation documents before shipment. They should also review refining capacity, tolling arrangements, inventory controls, domestic sales contracts and evidence that will be retained to substantiate compliance. The new clause does not state that every raw sugar consignment can use the TRQ; product description, quota eligibility and scheme conditions remain decisive."
        ]
      },
      {
        "id": "actions-for-importers",
        "heading": "Practical checks before using the TRQ",
        "paragraphs": [
          "Before concluding a purchase, verify the importer or quota holder's eligibility, the balance of the applicable quota, the precise customs classification and the original exemption conditions. Confirm the revised import cut-off with the customs broker and ensure that shipping, arrival and Bill of Entry timing leave sufficient time for clearance before 31 March 2027. Build a separate control for the 30 September 2027 conversion-and-sale deadline.",
          "Maintain a consignment-level audit trail linking the Bill of Entry, quantity received, refinery intake, processing output, stock reconciliation and domestic sale invoices. The notification does not prescribe a new form of evidence in the amendment text; businesses should confirm documentary expectations with their customs authority and professional advisers. GTI can assist with import compliance and landed-cost process reviews; the services page outlines the relevant support."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is the revised deadline to import raw sugar under the TRQ?",
        "answer": "Notification 39/2026 changes the deadline in the existing notification from 31 December 2026 to 31 March 2027."
      },
      {
        "question": "What must happen to raw sugar imported under the TRQ?",
        "answer": "It must be converted into white or refined sugar and sold in the domestic market by 30 September 2027."
      },
      {
        "question": "Does the extension make all raw sugar imports duty-free?",
        "answer": "No. The amendment operates within the existing TRQ exemption framework and does not remove its eligibility, quota or other conditions."
      }
    ],
    "sources": [
      {
        "label": "CBIC — Notification No. 39/2026-Customs, 10 December 2026",
        "url": "https://taxinformation.cbic.gov.in/view-pdf/1010857/ENG/Notifications"
      },
      {
        "label": "Government of India Gazette — Notification No. 39/2026-Customs, G.S.R. 1049(E)",
        "url": "https://egazette.gov.in/WriteReadData/2026/278584.pdf"
      },
      {
        "label": "CAclubindia — full text and summary of Customs Notification 39/2026",
        "url": "https://www.caclubindia.com/notice_circulars/customs-notification-no-39-2026-customs-raw-sugar-trq-import-timeline-extended-to-31-03-2027-11792.asp"
      },
      {
        "label": "GTI Services — import compliance and customs advisory",
        "url": "https://www.globaltradeintell.com/services"
      }
    ],
    "readTime": "5 min"
  },
  {
    "date": "Dec 14, 2026",
    "dateISO": "2026-12-14",
    "dateModifiedISO": "2026-12-14",
    "autoPublished": true,
    "byline": "Global Trade Intell Research Desk",
    "content": [],
    "slug": "india-calcined-gypsum-antidumping-duty-extended-june-2027",
    "title": "India Extends Anti-Dumping Duty on Calcined Gypsum Powder to 16 June 2027",
    "excerpt": "Notification 33/2026-Customs (ADD) moves the existing anti-dumping duty expiry date for calcined gypsum powder from 16 March to 16 June 2027 for imports originating in or exported from four named countries.",
    "category": "Trade Policy",
    image: complianceChecklistImg,
    imageAvif: complianceChecklistAvif,
    imageWebp: complianceChecklistWebp,
    "imageAlt": "Customs compliance documents and product classification checklist",
    "seoTitle": "India Calcined Gypsum ADD Extended to June 2027",
    "seoDescription": "CBIC Notification 33/2026-Customs (ADD) extends the existing calcined gypsum powder anti-dumping duty to 16 June 2027 for Iran, Oman, Saudi Arabia and the UAE.",
    "searchKeywords": [
      "India calcined gypsum anti-dumping duty 2027",
      "Notification 33/2026 Customs ADD",
      "calcined gypsum powder Iran Oman Saudi Arabia UAE",
      "India gypsum plaster import duty",
      "DGTR calcined gypsum sunset review"
    ],
    "sections": [
      {
        "id": "extension-and-scope",
        "heading": "What Notification 33/2026 changes",
        "paragraphs": [
          "The Ministry of Finance issued Notification No. 33/2026-Customs (ADD) on 10 December 2026, amending the existing anti-dumping duty measure in Notification No. 73/2021-Customs (ADD) dated 17 December 2021. The amendment replaces the date 16 March 2027 with 16 June 2027 in paragraph 3 of the principal notification. The existing measure therefore continues for the additional period stated in the amending notification.",
          "The measure concerns calcined gypsum powder, also described in the underlying trade-remedy record as gypsum plaster, originating in or exported from Iran, Oman, Saudi Arabia and the United Arab Emirates. The December amendment changes the end date; it does not set out a new duty rate or amend the product and country description in the principal notification."
        ]
      },
      {
        "id": "why-importers-should-check",
        "heading": "Why origin, export country and product scope matter",
        "paragraphs": [
          "Anti-dumping duty is not determined solely by the port of shipment or the supplier's trading address. Importers should check the origin and export-country conditions in the operative notification, the identity of the producer/exporter where the measure differentiates rates, and whether the imported product falls within the defined product scope. The eight-digit tariff classification can assist screening but should not replace the product description and legal scope in the notification.",
          "The Directorate General of Trade Remedies lists a sunset-review investigation for the same product and four countries under case AD/SSR/003/2026. The investigation record and the customs notification perform different functions: the DGTR process reviews the measure, while the Customs notification gives effect to the duty period currently applicable. Importers should not assume that an ongoing review automatically suspends the existing duty."
        ]
      },
      {
        "id": "importer-actions",
        "heading": "Practical steps for importers and procurement teams",
        "paragraphs": [
          "Update landed-cost models and purchase approvals for covered consignments that may be entered before or during the extended period. Ask suppliers for clear product specifications, producer details, country-of-origin evidence and export documentation. Have the customs broker verify the current notification and any later amendments immediately before filing the Bill of Entry, especially where goods are described commercially as plaster, stucco or gypsum powder.",
          "Importers should also monitor the sunset-review record for any recommendation or subsequent government action after the current notification. Do not treat the 16 June 2027 date as a guarantee that the measure will end on that date; a further legal instrument may change the position. GTI can assist with customs classification, trade-remedy screening and landed-cost review; the services page describes the relevant advisory."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is the new end date for the existing anti-dumping duty?",
        "answer": "Notification 33/2026-Customs (ADD) changes the date in the principal notification from 16 March 2027 to 16 June 2027."
      },
      {
        "question": "Which countries are covered?",
        "answer": "The underlying measure covers calcined gypsum powder originating in or exported from Iran, Oman, Saudi Arabia and the United Arab Emirates, subject to the exact scope of the principal notification."
      },
      {
        "question": "Did the December notification change the duty rate?",
        "answer": "The amendment text changes the date in paragraph 3. It does not set out a new rate or a revised product description."
      }
    ],
    "sources": [
      {
        "label": "CBIC — Notification No. 33/2026-Customs (ADD), 10 December 2026",
        "url": "https://taxinformation.cbic.gov.in/view-pdf/1010858/ENG/Notifications"
      },
      {
        "label": "DGTR — Calcined Gypsum Powder sunset-review case AD/SSR/003/2026",
        "url": "https://dgtr.gov.in/en/anti-dumping-cases/anti-dumping-investigation-concerning-imports-calcined-gypsum-powder-originating"
      },
      {
        "label": "DGTR — Final Findings on calcined gypsum powder, 27 September 2021",
        "url": "https://dgtr.gov.in/sites/default/files/2024-08/Final%20Finding%20NCV_6.pdf"
      },
      {
        "label": "India Code — Customs Tariff Act, 1975, including section 9A",
        "url": "https://www.indiacode.nic.in/bitstream/123456789/8774/1/a197551.pdf"
      },
      {
        "label": "GTI Services — import compliance and trade-remedy advisory",
        "url": "https://www.globaltradeintell.com/services"
      }
    ],
    "readTime": "5 min"
  },

  {
    date: "Dec 21, 2026",
    dateISO: "2026-12-21",
    dateModifiedISO: "2026-12-21",
    autoPublished: true,
    byline: "Global Trade Intell Research Desk",
    content: [],
    slug: "us-preliminary-countervailing-duty-welded-stainless-pipe-india-2026",
    title: "U.S. Announces Preliminary Subsidy Rates in Welded Stainless Pipe Investigation Involving India",
    excerpt: "The U.S. Department of Commerce announced preliminary countervailing-duty subsidy rates for welded stainless line and pressure pipe from India. Exporters and U.S. importers should check the exact product scope, company rate and Federal Register implementation status.",
    category: "Compliance",
    image: complianceChecklistImg,
    imageAvif: complianceChecklistAvif,
    imageWebp: complianceChecklistWebp,
    imageAlt: "Trade compliance papers and a checklist used to review an export shipment",
    seoTitle: "U.S. CVD Investigation: Indian Stainless Pipe Exports",
    seoDescription: "U.S. Commerce announced preliminary countervailing-duty rates for welded stainless line and pressure pipe from India. Check scope, company rates and next steps.",
    searchKeywords: [
      "US countervailing duty India stainless steel pipe",
      "welded stainless line and pressure pipe CVD",
      "C-533-951 India subsidy rates",
      "US trade remedy investigation Indian pipe exporters",
      "US CBP cash deposit preliminary CVD"
    ],
    sections: [
      {
        id: "preliminary-cvd-determination",
        heading: "What the U.S. Department of Commerce announced",
        paragraphs: [
          "On 15 December 2026, the U.S. Department of Commerce announced preliminary affirmative determinations in its countervailing-duty (CVD) investigations concerning welded stainless line and pressure pipe from India and Türkiye. The India investigation is identified as case C-533-951. Commerce's published preliminary subsidy-rate table lists 8.06% for Suncity Metals & Tubes Private Limited, 4.09% for Venus Pipes and Tubes Limited, 63.10% for Apex Tubes and Trilok Steel Industries, and 6.91% for all other Indian exporters. These are preliminary company-specific rates, not final determinations or a general rate for every stainless-steel pipe product.",
          "The investigation concerns the product described by Commerce as welded stainless line and pressure pipe. The exact scope is controlled by the investigation record and legal notice, not simply by a broad commercial description or an HS/HTS code. Commerce also has a concurrent anti-dumping investigation involving India and Türkiye; that is a separate proceeding and its outcome should not be inferred from the CVD rates."
        ]
      },
      {
        id: "what-preliminary-rates-mean",
        heading: "Preliminary rates are not the final outcome",
        paragraphs: [
          "A preliminary affirmative CVD determination is one stage in a U.S. trade-remedy proceeding. Under Commerce's general explanation, provisional cash-deposit measures are implemented from the date the preliminary determination is published in the Federal Register. The date of the Department's announcement and the Federal Register publication date should therefore not be treated as interchangeable. Importers should confirm the operative notice and U.S. Customs and Border Protection instructions before calculating or paying any deposit.",
          "Commerce states that the final CVD determination is currently scheduled for 27 April 2027, although the date may be extended. Final rates can differ after verification, comments and further proceedings. The U.S. International Trade Commission separately examines whether the relevant U.S. industry is materially injured or threatened with injury. The investigation is therefore ongoing; the preliminary rates should not be described as a final finding or permanent duty order."
        ]
      },
      {
        id: "exporter-importer-actions",
        heading: "Checks for Indian producers, exporters and U.S. importers",
        paragraphs: [
          "First, compare the product's technical specifications and manufacturing process with the written scope in the case record. Do not rely on the invoice description alone. Second, identify the producer and exporter involved in the U.S. entry and confirm whether the company-specific or all-others rate is applicable. Third, reconcile the U.S. HTS classification, country-of-origin analysis, producer identity and entry documentation with the importer and customs broker. The tariff headings listed by Commerce are useful screening references, but they do not replace the legal scope.",
          "Affected businesses should preserve sales, cost, subsidy-programme, production and shipment records and coordinate with qualified U.S. trade-remedy counsel on participation, verification and case deadlines. U.S. importers should obtain current written instructions from their broker before making landed-cost or deposit assumptions. GTI's services information outlines its trade-compliance and international trade advisory scope; the related UK coated-steel investigation article provides a separate example of how an active trade-remedy case can affect export planning."
        ]
      }
    ],
    faqs: [
      {
        question: "Are the announced subsidy rates final anti-dumping duties?",
        answer: "No. They are preliminary countervailing-duty subsidy rates. The concurrent anti-dumping investigation is separate, and the CVD proceeding has not reached its final determination."
      },
      {
        question: "Do the rates apply to every stainless-steel pipe export from India?",
        answer: "No. The legal product scope and the producer/exporter circumstances must be checked against the investigation record. A commercial description or tariff code alone is not sufficient."
      },
      {
        question: "When do U.S. importers need to consider cash deposits?",
        answer: "Commerce's general guidance says provisional measures take effect on publication of the preliminary determination in the Federal Register. Importers should verify the actual notice and CBP instructions for this case."
      },
      {
        question: "When is the final determination expected?",
        answer: "Commerce currently lists 27 April 2027 for the final CVD determination, but states that the date may be extended."
      }
    ],
    sources: [
      {
        label: "U.S. Department of Commerce — Preliminary affirmative CVD determinations, 15 December 2026",
        url: "https://www.trade.gov/preliminary-affirmative-determinations-countervailing-duty-investigations-welded-stainless-line-and"
      },
      {
        label: "U.S. Department of Commerce — Investigation initiation and case scope background",
        url: "https://www.trade.gov/initiation-ad-cvd-investigations-welded-stainless-line-and-pressure-pipe-india-republic-turkiye-and"
      },
      {
        label: "U.S. Department of Commerce — Preliminary determination FAQs and cash-deposit process",
        url: "https://www.trade.gov/faq/faqs-preliminary-determination-antidumping-duty-andor-countervailing-duty-investigation"
      },
      {
        label: "USITC — Preliminary investigation continued, 28 August 2026",
        url: "https://www.usitc.gov/press_room/news_release/2026/er0828_69140.htm"
      },
      {
        label: "GTI Insights — UK coated-steel trade-remedy investigation",
        url: "https://www.globaltradeintell.com/insights/uk-coated-steel-anti-dumping-investigation-indian-exporters"
      },
      {
        label: "GTI Services — trade compliance and advisory",
        url: "https://www.globaltradeintell.com/services"
      }
    ],
    readTime: "6 min"
  },
  {
    date: "Dec 21, 2026",
    dateISO: "2026-12-21",
    dateModifiedISO: "2026-12-21",
    autoPublished: true,
    byline: "Global Trade Intell Research Desk",
    content: [],
    slug: "india-us-interim-bilateral-trade-agreement-substantial-conclusion-2026",
    title: "India–U.S. Interim Trade Agreement: Negotiations Substantially Concluded, but Not Yet in Force",
    excerpt: "India and the United States announced substantial conclusion of negotiations for an interim bilateral trade agreement in December 2026. Businesses should prepare product-level assessments without treating proposed preferences as available tariff benefits before signature and entry into force.",
    category: "Market Trends",
    image: emergingMarketsImg,
    imageAvif: emergingMarketsAvif,
    imageWebp: emergingMarketsWebp,
    imageAlt: "International trade planning documents beside a world map",
    seoTitle: "India–U.S. Interim Trade Agreement: Exporter Guide",
    seoDescription: "What the India–U.S. Interim Bilateral Trade Agreement announcement means for exporters and importers, what remains unpublished and what to prepare now.",
    searchKeywords: [
      "India US interim bilateral trade agreement 2026",
      "India US trade agreement tariff benefits",
      "India exports to United States market access",
      "India US agreement not yet in force",
      "India US rules of origin and product compliance"
    ],
    sections: [
      {
        id: "status-of-interim-agreement",
        heading: "What has been agreed and what remains pending",
        paragraphs: [
          "On 14 December 2026, India and the United States announced that negotiations for an Interim Bilateral Trade Agreement had reached substantial conclusion. India's Ministry of Commerce and Industry published its summary on 15 December, and the joint statement says both countries will begin their internal processes to prepare the agreement for signature and entry into force. This is a significant negotiating milestone, but it is not the same as a signed agreement or an agreement already in force.",
          "As at 21 December 2026, the final legal text, product-level tariff schedules and implementation date have not been published in the cited joint statement. The Ministry's release describes expected or agreed areas of market access in broad terms, but those summaries do not allow an exporter to calculate a definitive preferential duty for a particular HS code. Existing customs treatment continues to apply until the final instrument takes effect and the relevant tariff arrangements are implemented."
        ]
      },
      {
        id: "sectors-and-market-access",
        heading: "Sectors identified in the official announcements",
        paragraphs: [
          "The Indian government describes opportunities for labour-intensive and MSME-linked sectors, including textiles and apparel, leather and footwear, gems and jewellery, toys, home décor, glass and ceramics, artisanal products, marine products, basmati rice, spices, tea, coffee, oilseeds, selected fruits and processed foods. It also refers to manufacturing, machinery, technology, automotive parts and cooperation on standards, accreditation and conformity assessment. The U.S. statement highlights India's intended tariff reductions on U.S. industrial goods and a range of food and agricultural products.",
          "The announcements also describe safeguards for sensitive Indian sectors and a preferential tariff-rate quota pathway for certain Indian automotive parts under the U.S. Section 232 framework. The precise product coverage, quota volumes, conditions, rates and procedures must be confirmed from the final text and implementing notices. Broad sector references are not proof that every product in a sector will qualify."
        ]
      },
      {
        id: "business-preparation",
        heading: "What exporters and importers should do before implementation",
        paragraphs: [
          "Exporters should identify their priority U.S. product lines and confirm the correct Indian export and U.S. import classifications at the appropriate level of detail. For each product, record the current U.S. duty treatment, any additional trade measures, country-of-origin position, competing supplier countries and relevant U.S. product standards or buyer specifications. Keep a baseline quotation and landed-cost model using current duties; do not price a shipment on the assumption that a future preference is already available.",
          "Importers sourcing from the United States should similarly identify products that may be affected by India's future tariff changes and assess supplier, inventory and customs implications only after the schedules and commencement provisions are known. Both sides should monitor rules of origin, documentary proof, product exclusions, quota administration and conformity-assessment arrangements. GTI's existing U.S. Section 301 analysis is useful background on tariff exposure, but it concerns a separate measure and should not be treated as the interim agreement's tariff schedule."
        ]
      }
    ],
    faqs: [
      {
        question: "Has the India–U.S. Interim Bilateral Trade Agreement entered into force?",
        answer: "No. The two governments announced substantial conclusion of negotiations. The final text must be signed and both sides must complete their domestic legal procedures before entry into force."
      },
      {
        question: "Are preferential U.S. tariffs already available to Indian exporters?",
        answer: "The announcement alone does not activate preferential treatment. Exporters should continue using the current applicable tariff treatment until the agreement is signed, brought into force and implemented for the relevant product."
      },
      {
        question: "Have the final product-level tariff schedules been published?",
        answer: "The cited joint statement and government summaries do not provide a complete final product-level tariff schedule. Businesses should wait for the final text and official implementation material."
      },
      {
        question: "Which businesses should start preparing?",
        answer: "Exporters and importers in the sectors identified by the governments can begin product classification, origin, standards and landed-cost reviews, while keeping current duty assumptions until implementation is confirmed."
      }
    ],
    sources: [
      {
        label: "Government of India, PIB — India–United States Interim Bilateral Trade Agreement, 15 December 2026",
        url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2349658&lang=1&reg=3"
      },
      {
        label: "U.S. Trade Representative — Joint Statement on the Interim Bilateral Trade Agreement, 14 December 2026",
        url: "https://ustr.gov/sites/default/files/files/Press/Releases/2026/JS%20on%20Interim%20BTA%2012.14.2026.pdf"
      },
      {
        label: "The White House — G20 Miami trade agreements fact sheet, 16 December 2026",
        url: "https://www.whitehouse.gov/fact-sheets/2026/12/president-trumps-strong-leadership-delivers-billions-in-deals-for-americans-at-g20-miami/"
      },
      {
        label: "USTR — Statement on the U.S.–India Bilateral Trade Agreement, 14 December 2026",
        url: "https://ustr.gov/about/policy-offices/press-office/press-releases/2026/december/ambassador-greer-issues-statement-us-india-bilateral-trade-agreement"
      },
      {
        label: "GTI Insights — U.S. Section 301 tariff proposals affecting India",
        url: "https://www.globaltradeintell.com/insights/us-section-301-proposed-tariffs-india-14-economies-2026"
      },
      {
        label: "GTI Services — international trade and market-access advisory",
        url: "https://www.globaltradeintell.com/services"
      }
    ],
    readTime: "6 min"
  },
{
  "date": "Dec 21, 2026",
  "dateISO": "2026-12-21",
  "dateModifiedISO": "2026-12-21",
  "autoPublished": true,
  "byline": "Global Trade Intell Research Desk",
  "content": [],
  "slug": "g20-doral-declaration-forced-labour-supply-chain-due-diligence-2026",
  "title": "G20 Doral Declaration: What Businesses Should Know About Forced Labour in Supply Chains",
  "excerpt": "The 15 December 2026 G20 Doral Declaration calls for stronger action against goods produced using forced labour. It is a political commitment, not a new directly applicable import ban; exporters should understand the practical due-diligence implications.",
  "category": "Supply Chain",
  "image": supplyChainImg,
  "imageAvif": supplyChainAvif,
  "imageWebp": supplyChainWebp,
  "imageAlt": "Container port at sunset with cranes and cargo ship",
  "seoTitle": "G20 Doral Declaration: Forced Labour Supply Chains",
  "seoDescription": "Understand the G20 Doral Declaration on forced labour in supply chains, its non-binding status and practical supplier due-diligence steps for exporters.",
  "searchKeywords": [
    "G20 Doral Declaration forced labour 2026",
    "forced labour supply chain due diligence exporters",
    "G20 declaration import goods forced labour",
    "supplier labour risk assessment international trade",
    "OECD responsible business conduct supply chains"
  ],
  "readTime": "6 min",
  "sections": [
    {
      "id": "doral-declaration-content",
      "heading": "What the G20 Doral Declaration says",
      "paragraphs": [
        "G20 Leaders adopted the Doral Declaration on 15 December 2026 at the Miami summit. It addresses resilient supply chains and affirms that forced labour has no place in global supply chains. The declaration recognises efforts to eradicate forced labour through domestic measures and international cooperation, including measures to prohibit and prevent the importation or sale of goods produced wholly or partly with forced labour.",
        "The declaration is a political statement by G20 leaders. It is not, by itself, a directly applicable customs regulation, a new blanket import prohibition or an automatic change to every G20 economy's import rules. Businesses must continue to assess the laws and enforcement measures that actually apply in each destination market. A declaration does not itself create a new universal certificate or audit format."
      ]
    },
    {
      "id": "doral-supply-chains",
      "heading": "Which exporters and supply chains should pay attention?",
      "paragraphs": [
        "The issue is relevant to labour-intensive and multi-tier supply chains, including textiles and garments, footwear and leather, agriculture, minerals and metals, and manufacturing. Overseas buyers may ask exporters to demonstrate how labour risks are identified and addressed beyond the immediate factory. The declaration does not establish a new G20-wide certificate or prescribe one universal supplier-audit format.",
        "For Indian manufacturers and merchant exporters, supplier statements, employment records and traceability information should support representations made to overseas customers. A supplier declaration alone may be insufficient where the buyer's applicable law requires risk-based due diligence, evidence of remediation or a traceable chain of custody. Requirements will depend on the destination, product, buyer contract and applicable legislation."
      ]
    },
    {
      "id": "doral-due-diligence-actions",
      "heading": "Practical supplier due-diligence steps",
      "paragraphs": [
        "Map the production chain for products sold into markets with forced-labour import controls. Identify material inputs, subcontractors, recruitment channels and locations where labour risks may arise. Maintain proportionate records of supplier onboarding, worker-age verification, wages and working hours, grievance mechanisms and corrective actions, while respecting privacy and local employment law.",
        "Review buyer contracts and questionnaires to understand the precise standard requested. Distinguish a voluntary code, a customer policy and a legal obligation. Where a concern is identified, document investigation and remediation rather than making unsupported assurances. ILO conventions and OECD responsible-business-conduct guidance provide reference frameworks, but they do not replace destination-specific legal advice. GTI can help map suppliers and review counterparty and export-market compliance risks."
      ]
    }
  ],
  "faqs": [
    {
      "question": "Does the Doral Declaration create a new import ban?",
      "answer": "No. It is a G20 political declaration, not a directly applicable customs regulation or a new blanket import prohibition."
    },
    {
      "question": "Does every exporter need a new forced-labour certificate?",
      "answer": "The declaration does not create a universal G20 certificate. Requirements depend on the laws and buyer standards applicable to the destination and product."
    },
    {
      "question": "What records should suppliers prepare?",
      "answer": "Depending on applicable rules and buyer requirements, useful records include supplier mapping, employment and wage records, subcontractor checks, risk assessments and documented corrective actions."
    }
  ],
  "sources": [
    {
      "label": "The White House — Doral Declaration, 15 December 2026",
      "url": "https://www.whitehouse.gov/presidential-actions/2026/12/doral-declaration/"
    },
    {
      "label": "ILO — Forced Labour Convention, 1930 (No. 29)",
      "url": "https://www.ilo.org/resource/c29-forced-labour-convention-1930"
    },
    {
      "label": "OECD — Due Diligence Guidance for Responsible Business Conduct",
      "url": "https://mneguidelines.oecd.org/due-diligence-guidance-for-responsible-business-conduct.htm"
    },
    {
      "label": "GTI Insights — Before You Ship: 7 Checks to Verify an Overseas Buyer",
      "url": "https://www.globaltradeintell.com/insights/verify-overseas-buyer-before-exporting"
    },
    {
      "label": "GTI Services — International trade and supply-chain advisory",
      "url": "https://www.globaltradeintell.com/services"
    }
  ]
},
{
  "date": "Dec 21, 2026",
  "dateISO": "2026-12-21",
  "dateModifiedISO": "2026-12-21",
  "autoPublished": true,
  "byline": "Global Trade Intell Research Desk",
  "content": [],
  "slug": "us-colombia-reciprocal-trade-framework-december-2026",
  "title": "U.S.–Colombia Reciprocal Trade Framework: What Exporters Should Watch",
  "excerpt": "The United States and Colombia announced a framework for a reciprocal trade agreement on 16 December 2026. Negotiations still need to be finalised; proposed tariff and customs commitments should not be treated as operative preferences.",
  "category": "Market Trends",
  "image": emergingMarketsImg,
  "imageAvif": emergingMarketsAvif,
  "imageWebp": emergingMarketsWebp,
  "imageAlt": "World map, trade planning documents and notebook",
  "seoTitle": "U.S.–Colombia Reciprocal Trade Framework: Business Impact",
  "seoDescription": "Review the 16 December 2026 U.S.–Colombia trade framework, its proposed tariff and customs commitments, pending legal steps and implications for competing suppliers.",
  "searchKeywords": [
    "US Colombia reciprocal trade framework 2026",
    "Colombia US trade agreement negotiations",
    "Colombia agricultural tariff commitments US",
    "Colombia customs digitalisation trade framework",
    "Indian exporters competition Colombia US suppliers"
  ],
  "readTime": "6 min",
  "sections": [
    {
      "id": "us-colombia-framework-status",
      "heading": "What the United States and Colombia announced",
      "paragraphs": [
        "On 16 December 2026, the United States and Colombia announced a framework for an Agreement on Reciprocal Trade. The joint statement describes commitments across goods, agriculture, customs procedures, standards, digital trade, labour and environmental matters. The parties said negotiations would continue in the coming weeks to finalise the agreement.",
        "This is not a signed and implemented free trade agreement. Businesses should not assume new tariff preferences, quotas or customs procedures are already available. The final legal text, product schedules, commencement provisions and domestic procedures must be reviewed before a shipment is priced or declared on the basis of this framework. Current tariffs and import requirements remain the operating baseline."
      ]
    },
    {
      "id": "us-colombia-tariff-customs-terms",
      "heading": "Proposed changes cover tariffs, standards and customs processes",
      "paragraphs": [
        "The published framework refers to Colombia eliminating remaining tariffs and quotas on specified U.S. agricultural imports, while the United States describes treatment for certain Colombian exports. It also addresses acceptance of specified agricultural certificates, barriers affecting products such as ethanol and dairy, and streamlined approvals for pharmaceuticals and medical devices. Precise product coverage and conditions depend on the final text and implementing schedules.",
        "Customs commitments include work towards pre-arrival processing, paperless trade, digitalised cross-border procedures and faster treatment for eligible low-risk shipments. These are framework commitments, not evidence that every process has already been implemented at Colombian ports. Importers must continue to use current customs and licensing procedures until competent authorities publish implementation instructions."
      ]
    },
    {
      "id": "us-colombia-indian-exporter-impact",
      "heading": "What Indian exporters and importers should do",
      "paragraphs": [
        "The development matters to Indian suppliers competing in Colombia, particularly agricultural and processed foods, rice, pharmaceuticals, medical devices, automotive products and engineering goods. If U.S. products receive improved access under a final arrangement, Colombian buyers may reassess sourcing, but the competitive effect depends on product-level tariffs, origin rules, logistics, certification and pricing.",
        "Indian exporters with Colombian customers should establish a baseline for current duties and product requirements, identify competing U.S. suppliers and check whether buyer specifications or procurement plans may change. Importers should not rely on a press statement as proof of preferential origin or clearance eligibility. Monitor the final agreement, compare its tariff schedules and confirm origin procedures before applying a preference. GTI can assist with product-level market and competitor assessments. A market comparison should also separate goods covered by the framework from services, procurement or regulatory commitments that may follow different implementation tracks."
      ]
    }
  ],
  "faqs": [
    {
      "question": "Has the U.S.–Colombia framework entered into force?",
      "answer": "No. The 16 December announcement describes a framework for an agreement, with negotiations continuing to finalise it."
    },
    {
      "question": "Can importers use new preferential tariffs now?",
      "answer": "No. Businesses should continue applying current customs treatment until a final agreement is signed, enters into force and is implemented."
    },
    {
      "question": "Which Indian exporters may be affected?",
      "answer": "Businesses selling agricultural products, processed foods, pharmaceuticals, medical devices, automotive products and engineering goods into Colombia may wish to monitor competitive changes."
    }
  ],
  "sources": [
    {
      "label": "The White House — Joint Statement on the U.S.–Colombia Framework Agreement, 16 December 2026",
      "url": "https://www.whitehouse.gov/briefings-statements/2026/12/joint-statement-on-framework-for-united-states-colombia-agreement-on-reciprocal-trade/"
    },
    {
      "label": "USTR — Statement on framework agreement with Colombia",
      "url": "https://ustr.gov/about/policy-offices/press-office/press-releases/2026/december/ambassador-greer-issues-statement-framework-agreement-reciprocal-trade-colombia"
    },
    {
      "label": "USTR — Fact sheet on U.S.–Colombia framework agreement",
      "url": "https://ustr.gov/about/policy-offices/press-office/fact-sheets/2026/december/fact-sheet-united-states-and-colombia-reach-framework-agreement-reciprocal-trade"
    },
    {
      "label": "GTI Insights — Canada–Indonesia CEPA: Tariff and origin checks",
      "url": "https://www.globaltradeintell.com/insights/canada-indonesia-cepa-entry-into-force-2026"
    },
    {
      "label": "GTI Services — Market research and market-access advisory",
      "url": "https://www.globaltradeintell.com/services"
    }
  ]
},
{
  "date": "Dec 21, 2026",
  "dateISO": "2026-12-21",
  "dateModifiedISO": "2026-12-21",
  "autoPublished": true,
  "byline": "Global Trade Intell Research Desk",
  "content": [],
  "slug": "india-eu-fta-signed-exporter-importer-preparation-2026",
  "title": "India–EU Free Trade Agreement Signed: What Exporters and Importers Should Prepare",
  "excerpt": "India and the European Union signed their Free Trade Agreement on 16 December 2026. The signing is a major market-access milestone, but preferential tariffs will apply only after the agreement completes the required procedures and enters into force.",
  "category": "Market Trends",
  "image": emergingMarketsImg,
  "imageAvif": emergingMarketsAvif,
  "imageWebp": emergingMarketsWebp,
  "imageAlt": "World map and export planning documents representing India–EU trade",
  "seoTitle": "India–EU FTA Signed: Exporter and Importer Preparation",
  "seoDescription": "Understand the India–EU FTA signed on 16 December 2026, the next approval steps and how businesses should prepare product classifications, origin evidence and compliance.",
  "searchKeywords": [
    "India EU Free Trade Agreement signed 2026",
    "India EU FTA exporters preparation",
    "India Europe tariff concessions entry into force",
    "India EU rules of origin certificate of origin",
    "EU market access Indian MSME exporters"
  ],
  "readTime": "6 min",
  "sections": [
    {
      "id": "india-eu-fta-signing",
      "heading": "What happened on 16 December 2026?",
      "paragraphs": [
        "India and the European Union signed their Free Trade Agreement at the EU–India Leaders' Meeting in Brussels on 16 December 2026. The signing followed the conclusion of negotiations on 27 January 2026 and marks an important step towards a new framework for goods, services, investment and wider economic cooperation. The European Commission and Government of India have published summaries of the negotiated outcome.",
        "Signing does not mean that the agreement is already in force. The EU process requires European Parliament consent and completion of applicable Council procedures. India's domestic procedures and final commencement arrangements must also be completed. Until the agreement enters into force and relevant tariff schedules are implemented, importers must continue applying existing customs duties and rules."
      ]
    },
    {
      "id": "india-eu-sectors-market-access",
      "heading": "Sectors and market-access areas to examine",
      "paragraphs": [
        "Official summaries identify sectors including textiles and apparel, leather and footwear, gems and jewellery, chemicals, pharmaceuticals, machinery, automotive products, medical devices, marine products and processed foods. The agreement also addresses services, intellectual property, digital trade and sustainability. Both sides have identified sensitive sectors and product-specific arrangements, so a broad sector reference is not a universal tariff exemption.",
        "Commercial value depends on final tariff schedules, product-specific rules of origin, exclusions, tariff-rate quotas where applicable and implementation timing. Standards, sanitary and phytosanitary controls, labelling, technical regulations and buyer specifications continue to matter. A lower customs duty does not remove the need to comply with EU product and market-access rules."
      ]
    },
    {
      "id": "india-eu-exporter-importer-preparation",
      "heading": "What Indian exporters and importers should prepare now",
      "paragraphs": [
        "Exporters should identify priority EU-bound products at the correct HS/CN level and record current import duties, competitor origins, product standards and trade-defence measures. Map material origins and manufacturing operations so the business can test the eventual product-specific rules of origin when the final text and implementation guidance are available. Keep supplier declarations, cost records and production evidence in an organised file.",
        "Indian importers should identify EU-origin products that may be affected by India's future tariff commitments and prepare landed-cost comparisons using today's rates until commencement. Do not quote preferential duty, issue a certificate of origin or claim that a shipment qualifies before entry-into-force conditions and operational procedures are confirmed. GTI can help prepare product-wise tariff and origin-readiness assessments. Businesses should also check whether future concessions are phased, subject to tariff-rate quotas, or affected by trade-remedy measures and safeguards."
      ]
    }
  ],
  "faqs": [
    {
      "question": "Has the India–EU FTA entered into force?",
      "answer": "No. It was signed on 16 December 2026, but the required EU and Indian procedures and commencement arrangements remain to be completed."
    },
    {
      "question": "Can an Indian exporter claim FTA tariff benefits immediately?",
      "answer": "No. Current customs duties continue until the agreement enters into force and the relevant tariff commitments and origin procedures become operational."
    },
    {
      "question": "Which documents should exporters begin preparing?",
      "answer": "Businesses can map HS/CN classifications, input origins, production steps, supplier declarations, product standards and current duty treatment. Final origin documents must follow the agreement's operative rules."
    },
    {
      "question": "Will every product receive zero duty?",
      "answer": "No. Tariff treatment depends on the final product schedule, exclusions, staging, origin rule and any quota or safeguard conditions."
    }
  ],
  "sources": [
    {
      "label": "European Commission — EU–India Agreements and signed FTA status",
      "url": "https://policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/india/eu-india-agreements_en"
    },
    {
      "label": "European Commission — EU–India Leaders' Meeting joint press release, 16 December 2026",
      "url": "https://ec.europa.eu/commission/presscorner/detail/en/read_26_2859"
    },
    {
      "label": "Government of India, PIB — India–EU FTA: key facts and negotiated outcome",
      "url": "https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=161148&id=161148&lang=1&reg=13"
    },
    {
      "label": "GTI Insights — EU CBAM and EUDR compliance update",
      "url": "https://www.globaltradeintell.com/insights/understanding-new-eu-trade-regulations"
    },
    {
      "label": "GTI Services — Market research and trade-compliance advisory",
      "url": "https://www.globaltradeintell.com/services"
    }
  ]
},
{
  "date": "Dec 21, 2026",
  "dateISO": "2026-12-21",
  "dateModifiedISO": "2026-12-21",
  "autoPublished": true,
  "byline": "Global Trade Intell Research Desk",
  "content": [],
  "slug": "eu-22nd-russia-sanctions-package-third-country-entities-2026",
  "title": "EU 22nd Russia Sanctions Package: Screening Risks for Global Trade",
  "excerpt": "The EU adopted its 22nd Russia sanctions package on 17 December 2026, adding measures affecting finance, energy and controlled goods. Businesses must check exact listed entities, goods and transaction rules rather than assume a blanket prohibition applies to every third-country transaction.",
  "category": "Compliance",
  "image": complianceChecklistImg,
  "imageAvif": complianceChecklistAvif,
  "imageWebp": complianceChecklistWebp,
  "imageAlt": "Export compliance checklist and sanctions-screening documents",
  "seoTitle": "EU 22nd Russia Sanctions Package: Trade Compliance",
  "seoDescription": "Review the EU's 17 December 2026 Russia sanctions package, third-country entities, dual-use restrictions and practical screening steps for exporters and importers.",
  "searchKeywords": [
    "EU 22nd Russia sanctions package 2026",
    "EU sanctions India UAE Thailand entities",
    "Regulation EU 2026/2846 dual use exports",
    "EU Russia sanctions third country screening",
    "EU export control counterparty end user checks"
  ],
  "readTime": "6 min",
  "sections": [
    {
      "id": "eu-22nd-sanctions-package",
      "heading": "What the EU adopted on 17 December",
      "paragraphs": [
        "On 17 December 2026, the Council of the European Union adopted its 22nd package of restrictive measures against Russia. The package extends the sanctions framework and introduces measures concerning financial networks, energy, shipping, trade and access to sensitive goods and technologies. The Council's announcement and individual legal acts must be read together because commencement dates and transaction rules can differ across measures.",
        "The Council identifies 19 entities established in Russia, Türkiye, Thailand, the United Arab Emirates, India and Serbia that are subject to tighter export restrictions concerning dual-use goods and advanced technologies under Annex IV of Regulation (EU) No. 833/2014. The package also contains measures targeting financial and energy-related networks and shipping enablers."
      ]
    },
    {
      "id": "third-country-sanctions-scope",
      "heading": "Why third-country businesses should review transactions",
      "paragraphs": [
        "The inclusion of an entity established in India or another third country does not mean every transaction with that country, every locally established company or every product is automatically prohibited. The precise listed legal entity, goods or technology, transaction, parties, jurisdictional connection and applicable authorisation rules must be checked against the amended regulation and annexes.",
        "The issue is relevant to engineering, electronics, industrial machinery, chemicals, technology, logistics and trading businesses dealing with EU-origin goods, controlled technology or Russia-related supply chains. An Indian intermediary should not assume routing, invoicing or a change of consignee removes an EU export-control restriction. A general country reference is not a substitute for screening the exact counterparty and item."
      ]
    },
    {
      "id": "sanctions-screening-actions",
      "heading": "Practical screening and documentation actions",
      "paragraphs": [
        "Re-screen customers, suppliers, banks, intermediaries, freight operators and end users against current EU consolidated and sectoral lists before accepting or fulfilling sensitive orders. Check whether goods fall within dual-use or other controlled classifications, whether an export authorisation is required and whether end use, final destination or onward transfer raises diversion concerns. Confirm the rules that apply to the exporter and transaction; EU measures do not automatically bind every non-EU transaction in the same way.",
        "Review payment routes, trade-finance counterparties, shipping instructions and contractual end-use declarations. Retain dated screening results, classification decisions, licences, customer explanations and escalation records. Recheck relevant lists before shipment because sanctions can change quickly. Obtain specialist advice where ownership, control, indirect supply or jurisdictional nexus is unclear. GTI can support counterparty due diligence and trade-compliance risk reviews."
      ]
    }
  ],
  "faqs": [
    {
      "question": "Does the EU's 22nd package ban all trade with Indian companies?",
      "answer": "No. The legal effect depends on the specific listed entity, goods, transaction and applicable jurisdiction. A country-wide blanket ban should not be inferred."
    },
    {
      "question": "Which businesses should pay particular attention?",
      "answer": "Businesses dealing in dual-use goods, advanced technologies, industrial machinery, electronics, chemicals, finance, logistics or Russia-related supply chains should review counterparties and transactions."
    },
    {
      "question": "Is a standard customer-name check sufficient?",
      "answer": "Not necessarily. Screening may need to consider exact legal identity, ownership or control, goods classification, end user, end use, destination, banks and intermediaries."
    }
  ],
  "sources": [
    {
      "label": "Council of the European Union — 22nd package of sanctions against Russia, 17 December 2026",
      "url": "https://www.consilium.europa.eu/en/press/press-releases/2026/12/17/22nd-package-of-sanctions-eu-extends-sanctions-for-three-more-years-and-cuts-off-russia-s-financial-networks-revenue-streams-and-access-to-the-eu/"
    },
    {
      "label": "Council Regulation (EU) 2026/2846 amending Regulation (EU) No. 833/2014",
      "url": "https://eur-lex.europa.eu/eli/reg/2026/2846/oj"
    },
    {
      "label": "Council Decision (CFSP) 2026/2847",
      "url": "https://eur-lex.europa.eu/eli/dec/2026/2847/oj"
    },
    {
      "label": "GTI Insights — Before You Ship: 7 Checks to Verify an Overseas Buyer",
      "url": "https://www.globaltradeintell.com/insights/verify-overseas-buyer-before-exporting"
    },
    {
      "label": "GTI Services — Counterparty due diligence and trade-compliance advisory",
      "url": "https://www.globaltradeintell.com/services"
    }
  ]
},
{
  "date": "Dec 21, 2026",
  "dateISO": "2026-12-21",
  "dateModifiedISO": "2026-12-21",
  "autoPublished": true,
  "byline": "Global Trade Intell Research Desk",
  "content": [],
  "slug": "eu-recycled-pet-rpet-food-contact-declarations-2026",
  "title": "EU rPET Rules: New Supply-Chain Declarations for Food-Contact Recycled Plastic",
  "excerpt": "Commission Regulation (EU) 2026/2376 changes traceability and declaration requirements for specified recycled PET materials and food-contact products. Transitional arrangements run into February and May 2027, so suppliers should identify the correct declaration for their stage in the chain.",
  "category": "Compliance",
  "image": complianceChecklistImg,
  "imageAvif": complianceChecklistAvif,
  "imageWebp": complianceChecklistWebp,
  "imageAlt": "Product compliance documentation and recycled plastic packaging specifications",
  "seoTitle": "EU rPET Rules: Food-Contact Declarations and Deadlines",
  "seoDescription": "Understand EU Regulation 2026/2376 for recycled PET food-contact materials, declarations P, A, B and C, product scope and 2027 transition deadlines.",
  "searchKeywords": [
    "EU rPET declaration requirements 2026",
    "Regulation EU 2026/2376 recycled PET",
    "recycled PET food contact declarations P A B C",
    "EU recycled plastic traceability importers",
    "rPET EU transition deadline February May 2027"
  ],
  "readTime": "6 min",
  "sections": [
    {
      "id": "rpet-regulation-change",
      "heading": "What Regulation (EU) 2026/2376 changes",
      "paragraphs": [
        "Commission Regulation (EU) 2026/2376 amends the EU framework for recycled plastic materials and articles intended to come into contact with food. It strengthens information that must accompany specified recycled PET materials and products as they move through recycling, conversion and later manufacturing stages. The measure forms part of the EU's traceability and food-contact compliance framework, not a general declaration rule for every plastic product.",
        "The measure applies from 18 November 2026. Transitional arrangements allow certain products complying with the earlier rules and requiring Declarations A or B to be placed on the market until 18 February 2027, and products requiring Declarations C or P until 18 May 2027, subject to the exact product and declaration conditions in the regulation. The transition is not a blanket exemption from food-contact requirements."
      ]
    },
    {
      "id": "rpet-scope-declarations",
      "heading": "Which recycled PET products and declarations are relevant?",
      "paragraphs": [
        "The regulation covers specified recycled PET input materials and food-contact supply-chain products, including plastic input or partially pre-treated material intended for recycling, recycled plastic supplied by a recycler, material after converter post-processing and later manufacturing stages where composition no longer changes. The exact scope is determined by the regulation's product descriptions and annexes, not by the broad commercial label “rPET”.",
        "The declarations identified in the amended framework include P, A, B and C for different stages of the supply chain. A supplier should establish which declaration applies to its actual role and material at dispatch, and ensure supporting information remains traceable to the previous operator. The declarations support compliance documentation; they do not replace food-contact safety requirements, authorisations or the need to verify that a recycling process is permitted."
      ]
    },
    {
      "id": "rpet-supplier-actions",
      "heading": "What suppliers and EU importers should do before shipping",
      "paragraphs": [
        "Indian recyclers, resin manufacturers, converters, sheet and film producers and packaging suppliers should map the product form and transaction stage against Annex I and the relevant declaration. Obtain the required declaration and upstream records from the previous operator, reconcile batch identity and quantities, and ensure documents accompany applicable goods. Do not assume a certification scheme or customer audit automatically substitutes for the statutory declaration.",
        "EU importers should confirm which supplier in the chain is responsible for issuing each declaration, how records will be retained and whether transitional relief applies to the specific material and stage. Build the February and May 2027 milestones into purchase specifications and supplier onboarding. If a product is not intended for food contact or does not fall within listed scope, do not extend the rule to it without checking the legal text. GTI can help review destination-market product documentation and supplier readiness."
      ]
    }
  ],
  "faqs": [
    {
      "question": "Does Regulation 2026/2376 apply to every recycled plastic product?",
      "answer": "No. It applies to specified recycled plastic materials and articles intended for food contact within the amended legal scope. Product descriptions and annexes must be checked."
    },
    {
      "question": "What are the transition dates for the declarations?",
      "answer": "The transition for specified A and B declaration products runs to 18 February 2027, and for specified C and P declaration products to 18 May 2027, subject to Article 2."
    },
    {
      "question": "Does an rPET certificate replace the new declaration?",
      "answer": "No. A certification scheme or audit document does not automatically replace a declaration required by the regulation or the wider food-contact safety framework."
    }
  ],
  "sources": [
    {
      "label": "Commission Regulation (EU) 2026/2376 amending Regulation (EU) 2022/1616",
      "url": "https://eur-lex.europa.eu/eli/reg/2026/2376/oj"
    },
    {
      "label": "Regulation (EU) 2022/1616 on recycled plastic materials and articles intended to come into contact with food",
      "url": "https://eur-lex.europa.eu/eli/reg/2022/1616/oj"
    },
    {
      "label": "European Commission — Food Contact Materials",
      "url": "https://food.ec.europa.eu/food-safety/chemical-safety/food-contact-materials_en"
    },
    {
      "label": "GTI Insights — EU CBAM and EUDR compliance update",
      "url": "https://www.globaltradeintell.com/insights/understanding-new-eu-trade-regulations"
    },
    {
      "label": "GTI Services — Product compliance and market-access advisory",
      "url": "https://www.globaltradeintell.com/services"
    }
  ]
},
{
  "date": "Dec 21, 2026",
  "dateISO": "2026-12-21",
  "dateModifiedISO": "2026-12-21",
  "autoPublished": true,
  "byline": "Global Trade Intell Research Desk",
  "content": [],
  "slug": "eu-provisional-safeguard-quotas-hybrid-passenger-vehicles-2026",
  "title": "EU Introduces Provisional Import Quotas for Specified Hybrid Passenger Vehicles",
  "excerpt": "The EU's provisional safeguard measure applies origin-specific quotas to specified new hybrid passenger vehicles from 1 December 2026. It is a quantitative restriction, not an additional tariff, and country exclusions and product scope must be checked before shipment.",
  "category": "Trade Policy",
  "image": euRegulationsImg,
  "imageAvif": euRegulationsAvif,
  "imageWebp": euRegulationsWebp,
  "imageAlt": "EU regulation documents and a small EU flag on a warm-lit wooden table",
  "seoTitle": "EU Hybrid Vehicle Import Quotas: Scope and Origin Rules",
  "seoDescription": "Review EU Regulation 2026/2614 on provisional safeguard quotas for specified hybrid passenger vehicles, origin-based limits, exemptions and the 2027 end date.",
  "searchKeywords": [
    "EU hybrid vehicle import quotas 2026",
    "Regulation EU 2026/2614 hybrid safeguard",
    "EU provisional safeguard hybrid passenger cars",
    "EU CN 8703 hybrid vehicle quotas",
    "EU origin based vehicle import restrictions"
  ],
  "readTime": "6 min",
  "sections": [
    {
      "id": "hybrid-quota-safeguard",
      "heading": "A quota-based safeguard, not an additional customs duty",
      "paragraphs": [
        "Commission Implementing Regulation (EU) 2026/2614 establishes provisional safeguard quotas for specified new hybrid passenger vehicles. The measure applies from 1 December 2026 and runs for 200 calendar days, ending on 18 June 2027. It uses quantitative limits by country of origin rather than imposing an additional tariff rate.",
        "For an import within scope, the applicable country quota and remaining balance matter. Once the relevant quota is exhausted, further imports covered by the measure cannot be admitted under that quota arrangement. The regulation also specifies country and developing-country exclusions, so traders must not assume every origin is treated in the same way."
      ]
    },
    {
      "id": "hybrid-vehicle-scope",
      "heading": "Which vehicles and tariff classifications are covered?",
      "paragraphs": [
        "The measure concerns certain new passenger hybrid vehicles designed for the transport of nine or fewer persons, including the driver, with an internal-combustion engine and one or more electric motors. It covers specified goods under CN codes ex 8703 40 10, ex 8703 50 00, ex 8703 60 10 and ex 8703 70 00 with named TARIC codes. “Ex” means the legal product description limits the tariff heading.",
        "Origin is assessed under the EU's non-preferential origin rules. A vehicle's shipping country, seller address or route is not proof of origin. The regulation contains country and developing-country exclusions, with exceptions. Whether an Indian-origin vehicle is excluded must be checked against the operative annexes and origin rules, not inferred from a general description."
      ]
    },
    {
      "id": "hybrid-vehicle-actions",
      "heading": "Practical checks before placing or clearing orders",
      "paragraphs": [
        "Manufacturers, exporters and EU importers should confirm whether the vehicle is new, its powertrain configuration, passenger capacity, CN/TARIC code and non-preferential origin. Ask the customs broker to verify the specific quota allocation and remaining balance applicable on the planned declaration date. Keep technical specifications, production records and origin evidence consistent with the customs entry.",
        "Indian automotive businesses should distinguish complete vehicles from components: this measure does not automatically extend to every automotive part. Importers should monitor quota use and the measure's end date, and should not describe it as a new duty. Exporters should obtain transaction-specific customs advice where classification, origin or an exclusion is uncertain. GTI can support product-classification and destination-market compliance reviews. Quota availability can change as declarations are accepted, so obtain the latest customs allocation before confirming delivery and release timing."
      ]
    }
  ],
  "faqs": [
    {
      "question": "Is the EU hybrid vehicle measure an additional tariff?",
      "answer": "No. Regulation 2026/2614 establishes provisional quantitative import quotas by origin rather than an additional customs duty."
    },
    {
      "question": "When does the provisional safeguard end?",
      "answer": "The measure runs for 200 calendar days from 1 December 2026, ending on 18 June 2027."
    },
    {
      "question": "Are all hybrid vehicles and automotive components covered?",
      "answer": "No. The regulation covers specified new passenger vehicles meeting the legal product description and tariff subdivisions. Components are not automatically covered."
    }
  ],
  "sources": [
    {
      "label": "Commission Implementing Regulation (EU) 2026/2614 on provisional safeguard quotas for hybrid passenger vehicles",
      "url": "https://eur-lex.europa.eu/eli/reg_impl/2026/2614/oj"
    },
    {
      "label": "European Commission Access2Markets — Provisional import quotas for hybrid passenger vehicles",
      "url": "https://trade.ec.europa.eu/access-to-markets/en/news/eu-imposes-provisional-import-quotas-hybrid-passenger-vehicles"
    },
    {
      "label": "Regulation (EU) 2015/478 on common rules for imports",
      "url": "https://eur-lex.europa.eu/eli/reg/2015/478/oj"
    },
    {
      "label": "GTI Insights — EU trade-defence measures affecting Indian steel and PVDF exporters",
      "url": "https://www.globaltradeintell.com/insights/eu-trade-defence-indian-steel-pvdf-exports-2026"
    },
    {
      "label": "GTI Services — Customs and market-access advisory",
      "url": "https://www.globaltradeintell.com/services"
    }
  ]
},
{
  "date": "Dec 21, 2026",
  "dateISO": "2026-12-21",
  "dateModifiedISO": "2026-12-21",
  "autoPublished": true,
  "byline": "Global Trade Intell Research Desk",
  "content": [],
  "slug": "eu-2027-combined-nomenclature-customs-classification-january-2027",
  "title": "EU 2027 Combined Nomenclature Takes Effect on 1 January: Customs Checks for Traders",
  "excerpt": "The EU's 2027 Combined Nomenclature applies from 1 January 2027. Exporters and importers should review affected product classifications, customs master data and declarations before shipments made under the new nomenclature.",
  "category": "Compliance",
  "image": complianceChecklistImg,
  "imageAvif": complianceChecklistAvif,
  "imageWebp": complianceChecklistWebp,
  "imageAlt": "Customs tariff classification paperwork and product master data checklist",
  "seoTitle": "EU 2027 Combined Nomenclature: Customs Code Changes",
  "seoDescription": "Prepare for the EU 2027 Combined Nomenclature from 1 January. Review affected product groups, CN code changes and customs master-data checks.",
  "searchKeywords": [
    "EU 2027 Combined Nomenclature January 1",
    "2027 CN codes EU customs tariff",
    "EU Combined Nomenclature classification changes 2027",
    "TARIC tariff code product master update",
    "EU customs classification wind turbines batteries PET flakes"
  ],
  "readTime": "6 min",
  "sections": [
    {
      "id": "cn-start-date",
      "heading": "When the 2027 Combined Nomenclature applies",
      "paragraphs": [
        "The European Commission published the 2027 version of the Combined Nomenclature (CN) in October 2026. The updated nomenclature applies from 1 January 2027 and forms the basis for the EU's goods classification and Common Customs Tariff. This annual classification update is a practical priority for businesses preparing January shipments.",
        "The CN is used to classify goods for customs declarations, tariff measures and trade statistics. It is based on the Harmonized System but adds EU-specific subdivisions. A code used in 2026 should not automatically be copied into a declaration made under the 2027 nomenclature; product descriptions, legal notes and new or deleted subdivisions must be checked."
      ]
    },
    {
      "id": "cn-product-groups",
      "heading": "Product areas identified for classification review",
      "paragraphs": [
        "The 2027 update includes changes relevant to sustainability, renewable energy, recycling and other goods. Areas highlighted by the Commission include wind-turbine components, permanent magnets, rare-earth-containing waste, lithium-ion accumulators, aluminium waste and scrap, PET flakes, and selected beef and wood products. These descriptions are prompts for a review, not a statement that every broad commercial category receives a new code.",
        "The correct classification depends on objective characteristics, composition, function, condition and wording of the CN. A product name or supplier's legacy code is not enough. Where a code changes, the tariff rate, licence requirement, trade-defence measure, statistical reporting or other control may also need to be rechecked in TARIC."
      ]
    },
    {
      "id": "cn-customs-actions",
      "heading": "What exporters, importers and customs teams should do",
      "paragraphs": [
        "Review product masters for EU-bound goods and identify SKUs that may be affected by new or revised CN subdivisions. Ask the EU importer or customs broker to confirm the 2027 code and TARIC measures before the first relevant declaration. Update invoices, product specifications, customs instructions, ERP mappings and internal classification notes where required.",
        "Do not apply a new code merely because an item is associated with a named sector. Compare precise legal wording and explanatory notes, and seek Binding Tariff Information where appropriate and commercially justified. Retain the rationale and supporting product information used for classification. GTI can assist with HS/CN classification reviews; final EU declarations should be confirmed with the responsible importer or customs representative. Keep the old-to-new code mapping, effective-date note and broker confirmation together so later post-clearance questions can be answered consistently. For frequently shipped SKUs, assign an owner and review date so the customs master is checked again when a later CN amendment is issued."
      ]
    }
  ],
  "faqs": [
    {
      "question": "When does the EU 2027 Combined Nomenclature apply?",
      "answer": "The 2027 CN applies from 1 January 2027."
    },
    {
      "question": "Does every product keep the same CN code as in 2026?",
      "answer": "Not necessarily. Traders should check the 2027 nomenclature for new, revised or deleted subdivisions and compare legal product descriptions."
    },
    {
      "question": "Does a CN code alone determine all import requirements?",
      "answer": "No. The code helps identify tariff and control measures, but product characteristics, origin, intended use and applicable legal text also matter."
    }
  ],
  "sources": [
    {
      "label": "European Commission — 2027 version of the Combined Nomenclature, published 30 October 2026",
      "url": "https://taxation-customs.ec.europa.eu/news/commission-publishes-2027-version-combined-nomenclature-2026-10-30_en"
    },
    {
      "label": "Commission Implementing Regulation (EU) 2026/2163 amending the Combined Nomenclature",
      "url": "https://eur-lex.europa.eu/eli/reg_impl/2026/2163/oj"
    },
    {
      "label": "European Commission — EU Customs Tariff and TARIC",
      "url": "https://taxation-customs.ec.europa.eu/customs-4/calculation-customs-duties/customs-tariff/eu-customs-tariff-taric_en"
    },
    {
      "label": "GTI Insights — EU CBAM and EUDR compliance update",
      "url": "https://www.globaltradeintell.com/insights/understanding-new-eu-trade-regulations"
    },
    {
      "label": "GTI Services — Customs classification and trade-compliance advisory",
      "url": "https://www.globaltradeintell.com/services"
    }
  ]
},
{
  "date": "Dec 21, 2026",
  "dateISO": "2026-12-21",
  "dateModifiedISO": "2026-12-21",
  "autoPublished": true,
  "byline": "Global Trade Intell Research Desk",
  "content": [],
  "slug": "india-raw-sugar-dgft-registration-certificate-duty-free-import-mechanism-2026",
  "title": "India Opens Separate DGFT Registration Certificate Route for Duty-Free Raw Sugar Imports",
  "excerpt": "DGFT's December 2026 changes create a separate Registration Certificate route for eligible raw-sugar processors and qualifying bulk consumers through July 2027. This route is distinct from the existing 10-lakh-MT TRQ and carries processing, sale and reporting conditions.",
  "category": "Trade Policy",
  "image": euRegulationsImg,
  "imageAvif": euRegulationsAvif,
  "imageWebp": euRegulationsWebp,
  "imageAlt": "Indian commodity import paperwork and sugar trade documentation",
  "seoTitle": "India Raw Sugar Duty-Free Imports: DGFT RC Route 2026",
  "seoDescription": "Understand DGFT Notification 54/2026-27 and Public Notice 44/2026-27 for the separate raw-sugar Registration Certificate route, eligibility and deadlines.",
  "searchKeywords": [
    "India raw sugar duty free import Registration Certificate 2026",
    "DGFT Notification 54/2026-27 raw sugar",
    "DGFT Public Notice 44/2026-27 sugar",
    "ITC HS 170114 raw sugar import",
    "India raw sugar RC processing deadline October 2027"
  ],
  "readTime": "6 min",
  "sections": [
    {
      "id": "sugar-rc-route",
      "heading": "A separate Registration Certificate route—not an extension of the existing TRQ",
      "paragraphs": [
        "DGFT Notification No. 54/2026-27 and Public Notice No. 44/2026-27 introduce a separate Registration Certificate (RC) mechanism for specified raw sugar under ITC(HS) 170114. The mechanism provides an additional route for eligible applicants to import raw sugar subject to prescribed conditions and a Bill of Entry deadline of 31 July 2027.",
        "This route is distinct from the existing duty-free 10-lakh-metric-tonne tariff-rate quota, whose import period runs to 31 March 2027 under its own conditions. The RC process is not a general permission for any trader to import unlimited raw sugar duty-free. Applicants must qualify, obtain a registration and comply with linked processing, domestic-sale and reporting requirements."
      ]
    },
    {
      "id": "sugar-rc-eligibility",
      "heading": "Who may apply and what the application requires",
      "paragraphs": [
        "The DGFT procedure identifies sugar mills and refineries with their own functional capacity to convert raw sugar into white or refined sugar, Indian Sugar Exim Corporation Ltd., and qualifying bulk consumers with an agreement with a sugar mill or refinery for processing. Applicants must provide a valid import purchase contract, contracted quantity, supplier and origin details, expected shipment and delivery schedule and evidence supporting eligibility. A processing agreement is required where the applicant relies on another mill or refinery.",
        "Applications are made through DGFT's Import Management System. The RC is valid for two months from issue or until 31 July 2027, whichever is earlier. The procedure provides for online issuance on a first-come, first-served basis subject to eligibility and completeness. Businesses should not commit to shipment until they understand the RC conditions, processing arrangements and customs treatment applicable to the consignment."
      ]
    },
    {
      "id": "sugar-processing-sale",
      "heading": "Processing, domestic sale and reporting conditions",
      "paragraphs": [
        "Raw sugar imported under the RC must be processed at the mill or refinery declared in the certificate. It cannot be sold as raw sugar in the domestic market. The resulting white or refined sugar must be sold domestically by 31 October 2027. The procedure also requires periodic reporting covering contract, shipment, arrival and clearance quantities. Applicants need a quantity-wise control trail from import through processing and final domestic sale.",
        "The DGFT registration is only one part of import compliance. Notification 54/2026-27 refers to a relevant Department of Revenue customs exemption instrument; importers must verify that operative notification, classification, eligibility and documentary conditions before assuming the concession applies to a Bill of Entry. Do not confuse the new RC route with the previously published amendment to the existing TRQ. GTI can assist with import-process mapping and documentation review."
      ]
    }
  ],
  "faqs": [
    {
      "question": "Is the new raw-sugar RC route the same as the existing 10-lakh-MT TRQ?",
      "answer": "No. The DGFT RC route is a separate mechanism with its own eligible applicants, registration validity, processing and domestic-sale conditions. The existing TRQ remains governed by its own terms."
    },
    {
      "question": "Who can apply for the raw-sugar Registration Certificate?",
      "answer": "Eligible sugar mills or refineries with functional processing capacity, Indian Sugar Exim Corporation Ltd. and qualifying bulk consumers with a processing agreement are identified in the DGFT procedure."
    },
    {
      "question": "What is the deadline for domestic sale of refined sugar?",
      "answer": "The DGFT procedure specifies that white or refined sugar produced from the RC imports must be sold domestically by 31 October 2027."
    },
    {
      "question": "Does DGFT registration alone prove customs duty-free treatment?",
      "answer": "No. Importers must also verify the applicable Department of Revenue Customs exemption instrument and the conditions applying to the specific import."
    }
  ],
  "sources": [
    {
      "label": "DGFT Notification No. 54/2026-27 — raw sugar import policy conditions, Gazette of India",
      "url": "https://egazette.gov.in/WriteReadData/2026/278743.pdf"
    },
    {
      "label": "DGFT Public Notice No. 44/2026-27 — Registration Certificate procedure, Gazette of India",
      "url": "https://egazette.gov.in/WriteReadData/2026/278744.pdf"
    },
    {
      "label": "Directorate General of Foreign Trade — Import Management System",
      "url": "https://www.dgft.gov.in/CP/"
    },
    {
      "label": "GTI Insights — Existing raw sugar TRQ extension and domestic-sale condition",
      "url": "https://www.globaltradeintell.com/insights/india-raw-sugar-trq-import-deadline-extended-march-2027"
    },
    {
      "label": "GTI Services — Import compliance and customs advisory",
      "url": "https://www.globaltradeintell.com/services"
    }
  ]
},
{
  "date": "Dec 21, 2026",
  "dateISO": "2026-12-21",
  "dateModifiedISO": "2026-12-21",
  "autoPublished": true,
  "byline": "Global Trade Intell Research Desk",
  "content": [],
  "slug": "india-cbic-notification-107-2026-customs-tariff-values-december",
  "title": "India Revises Customs Tariff Values for Edible Oils, Gold, Silver and Other Imports",
  "excerpt": "CBIC Notification 107/2026-Customs (N.T.), effective 16 December 2026, revises notified tariff values for specified edible oils, brass scrap, gold, silver and areca nuts. Importers should match the precise description and tariff entry before filing.",
  "category": "Compliance",
  "image": complianceChecklistImg,
  "imageAvif": complianceChecklistAvif,
  "imageWebp": complianceChecklistWebp,
  "imageAlt": "Customs valuation documents and import commodity records",
  "seoTitle": "India Customs Tariff Values: CBIC Notification 107/2026",
  "seoDescription": "Check revised Indian customs tariff values effective 16 December 2026 for specified edible oils, brass scrap, gold, silver and areca nuts.",
  "searchKeywords": [
    "CBIC Notification 107/2026 Customs NT tariff values",
    "India customs tariff value edible oil December 2026",
    "gold silver tariff value India 16 December 2026",
    "brass scrap notified tariff value India",
    "areca nut customs tariff value December 2026"
  ],
  "readTime": "6 min",
  "sections": [
    {
      "id": "cbic-tariff-value-notification",
      "heading": "Revised notified values effective 16 December 2026",
      "paragraphs": [
        "The Central Board of Indirect Taxes and Customs issued Notification No. 107/2026-Customs (N.T.) dated 15 December 2026, revising notified tariff values under section 14(2) of the Customs Act, 1962. The new values apply from 16 December 2026 to specified goods and tariff descriptions in the notification.",
        "The revised entries include crude and refined palm oil and palmolein, crude soybean oil, brass scrap, specified gold and silver categories and areca nuts. A notified tariff value is a statutory customs-valuation reference for covered goods; it is not necessarily the commercial invoice price or prevailing market value."
      ]
    },
    {
      "id": "cbic-tariff-values",
      "heading": "Key revised values and product distinctions",
      "paragraphs": [
        "The notification lists crude palm oil at USD 1,109 per metric tonne; RBD palm oil at USD 1,155 per tonne; other palm oil at USD 1,132 per tonne; crude palmolein at USD 1,163 per tonne; RBD palmolein at USD 1,166 per tonne; other palmolein at USD 1,165 per tonne; and crude soybean oil at USD 1,248 per tonne. Brass scrap is listed at USD 7,213 per tonne; specified gold at USD 1,185 per 10 grams; specified silver at USD 1,398 per kilogram; and areca nuts at USD 11,015 per tonne.",
        "The tariff descriptions and exclusions are essential. The silver entry excludes foreign-currency coins, jewellery made of silver and articles made of silver. The gold and silver entries also refer to specified categories and customs-benefit conditions. Importers should not apply a bullion-related value to a finished article merely because it contains the metal."
      ]
    },
    {
      "id": "cbic-tariff-value-actions",
      "heading": "What importers should update before the next Bill of Entry",
      "paragraphs": [
        "Importers of edible oils, bullion, brass scrap and areca nuts should update customs valuation references and product masters for the effective date. Check the exact goods description, classification, unit of measure and category against the amending notification. Review pending and planned Bills of Entry with the customs broker, taking account of the legally relevant date and applicable notification.",
        "Where goods do not match the listed description or fall within an exclusion, do not apply the tariff value by analogy. Retain the invoice, product specification, weight and quality records and a record of the tariff-value entry considered. For a complex product or unclear classification, obtain a documented review before filing. GTI can assist with import documentation and customs valuation-process checks; final assessment remains with Customs."
      ]
    }
  ],
  "faqs": [
    {
      "question": "When do the revised tariff values apply?",
      "answer": "Notification 107/2026-Customs (N.T.) is effective from 16 December 2026."
    },
    {
      "question": "Does the notified tariff value replace the supplier's commercial invoice value?",
      "answer": "It is a statutory customs-valuation reference for the specified goods and does not simply replace the commercial transaction price for all purposes."
    },
    {
      "question": "Does the notified silver value cover silver jewellery?",
      "answer": "No. The notification's explanation excludes foreign-currency coins, jewellery made of silver and articles made of silver. Check the exact description and category."
    }
  ],
  "sources": [
    {
      "label": "CBIC Notification No. 107/2026-Customs (N.T.), 15 December 2026, Gazette of India",
      "url": "https://egazette.gov.in/WriteReadData/2026/278810.pdf"
    },
    {
      "label": "Customs Act, 1962 — section 14, India Code",
      "url": "https://www.indiacode.nic.in/"
    },
    {
      "label": "CBIC — Customs notifications and tariff-value updates",
      "url": "https://taxinformation.cbic.gov.in/content-page/explore-notification"
    },
    {
      "label": "GTI Insights — Previous notified silver customs tariff-value update",
      "url": "https://www.globaltradeintell.com/insights/india-silver-customs-tariff-value-revised-november-2026"
    },
    {
      "label": "GTI Services — Import compliance and customs advisory",
      "url": "https://www.globaltradeintell.com/services"
    }
  ]
},
{
  "date": "Dec 21, 2026",
  "dateISO": "2026-12-21",
  "dateModifiedISO": "2026-12-21",
  "autoPublished": true,
  "byline": "Global Trade Intell Research Desk",
  "content": [],
  "slug": "india-draft-non-basmati-rice-export-quality-inspection-rules-2026",
  "title": "India Proposes Quality-Control and Inspection Rules for Non-Basmati Rice Exports",
  "excerpt": "The draft Export of Non-Basmati Rice (Quality Control and Inspection) Rules, 2026 proposes consignment inspection and quality standards, but APEDA has confirmed that the provisions remain unimplemented. Exporters should review the proposal without treating it as current law.",
  "category": "Compliance",
  "image": complianceChecklistImg,
  "imageAvif": complianceChecklistAvif,
  "imageWebp": complianceChecklistWebp,
  "imageAlt": "Rice export quality inspection documents and shipment records",
  "seoTitle": "India Non-Basmati Rice Export Inspection Rules: Draft 2026",
  "seoDescription": "Review India's draft non-Basmati rice export inspection order, proposed testing and certification requirements and the current consultation status.",
  "searchKeywords": [
    "India draft non Basmati rice export inspection rules 2026",
    "S.O. 6685(E) rice quality control inspection",
    "APEDA non Basmati rice draft order",
    "rice export pesticide residue mycotoxin limits India",
    "non basmati rice export certification proposal"
  ],
  "readTime": "6 min",
  "sections": [
    {
      "id": "rice-inspection-draft-status",
      "heading": "A draft proposal—not an implemented export requirement",
      "paragraphs": [
        "The Ministry of Commerce and Industry published draft Export of Non-Basmati Rice (Quality Control and Inspection) Rules, 2026 through Gazette notification S.O. 6685(E) dated 7 December 2026. APEDA issued an advisory on 14 December explaining that the proposed order remains at the draft stage and none of its provisions has been implemented. Existing export procedures therefore continue to apply unless and until a final order is notified.",
        "The draft invites objections and suggestions within the specified 30-day period from Gazette publication. Exporters, millers, processors, merchant exporters and inspection bodies should distinguish consultation language from an enforceable requirement. A proposed standard, inspection step or certificate should not be represented as mandatory for shipments under the current rules."
      ]
    },
    {
      "id": "rice-draft-content",
      "heading": "What the draft inspection framework proposes",
      "paragraphs": [
        "The draft contemplates a formal quality-control and inspection framework for non-Basmati rice exports, including consignment-wise inspection, approval and monitoring of establishments, inspection certification by designated agencies and risk-based monitoring. It also refers to food-safety and product-quality requirements and alignment with importing-country and international standards.",
        "The proposal includes pesticide-residue and mycotoxin specifications for substances relevant to some destination markets, including examples such as acephate, carbendazim, chlorpyrifos, tricyclazole, thiamethoxam, aflatoxins and ochratoxin A. Exact limits and product scope must be read from the draft annexures; examples are not a substitute for the actual prescribed values."
      ]
    },
    {
      "id": "rice-exporter-readiness",
      "heading": "How rice exporters should prepare during consultation",
      "paragraphs": [
        "Exporters can compare current laboratory testing, batch identification, pesticide-use controls, storage practices, traceability and supplier declarations with the draft's proposed requirements. They should examine whether laboratories can test the specified analytes at proposed limits and whether mill-level records can link a tested sample to the exported consignment.",
        "Do not stop shipments or issue new mandatory declarations solely on the basis of the draft. Continue to meet current Indian export policy and destination-market food-safety requirements. Interested stakeholders may submit evidence-based representations within the consultation period, identifying technical feasibility, sampling, testing capacity and cost implications. Monitor APEDA and the Ministry for any final notification and effective date. GTI can help review destination-market food-compliance requirements and export documentation. Keep existing export-policy checks and destination-market test results separate from the draft-gap assessment, so consultation preparation does not interrupt compliant shipments. Date consultation submissions, laboratory results and supplier communications so a final rule can be compared with the proposal without confusing draft and binding requirements."
      ]
    }
  ],
  "faqs": [
    {
      "question": "Are the proposed non-Basmati rice inspection rules already mandatory?",
      "answer": "No. APEDA's 14 December 2026 advisory states that the order remains a draft and its proposed provisions have not been implemented."
    },
    {
      "question": "Which products are covered by the draft?",
      "answer": "The draft concerns non-Basmati rice exports, with detailed scope and technical requirements set out in the Gazette draft and its annexures."
    },
    {
      "question": "What should exporters do now?",
      "answer": "Review the draft, assess laboratory and traceability readiness, continue complying with existing requirements and consider submitting comments within the consultation period."
    }
  ],
  "sources": [
    {
      "label": "APEDA — Advisory on Draft Export of Non-Basmati Rice Quality Control and Inspection Order, 14 December 2026",
      "url": "https://apeda.gov.in/sites/default/files/announcements/Advisory_Draft_Order_on_Quality_Control_and_Inspection.pdf"
    },
    {
      "label": "Gazette of India — Draft Order S.O. 6685(E), 7 December 2026",
      "url": "https://egazette.gov.in/WriteReadData/2026/278622.pdf"
    },
    {
      "label": "Export Inspection Council of India — Export inspection and certification",
      "url": "https://eicindia.gov.in/"
    },
    {
      "label": "GTI Insights — India Export Compliance Checklist",
      "url": "https://www.globaltradeintell.com/insights/export-compliance-checklist"
    },
    {
      "label": "GTI Services — Export compliance and documentation advisory",
      "url": "https://www.globaltradeintell.com/services"
    }
  ]
},
{
  "date": "Dec 21, 2026",
  "dateISO": "2026-12-21",
  "dateModifiedISO": "2026-12-21",
  "autoPublished": true,
  "byline": "Global Trade Intell Research Desk",
  "content": [],
  "slug": "us-vietnam-reciprocal-fair-balanced-trade-agreement-negotiations-2026",
  "title": "U.S.–Vietnam Trade Agreement Negotiations Substantially Concluded: What Suppliers Should Watch",
  "excerpt": "The United States and Vietnam announced substantial conclusion of negotiations for a reciprocal trade agreement on 14 December 2026. Signature and entry into force remain pending, so current tariff treatment continues.",
  "category": "Market Trends",
  "image": emergingMarketsImg,
  "imageAvif": emergingMarketsAvif,
  "imageWebp": emergingMarketsWebp,
  "imageAlt": "Southeast Asian port and international trade planning map",
  "seoTitle": "U.S.–Vietnam Trade Agreement: Negotiations Concluded",
  "seoDescription": "Understand the U.S.–Vietnam reciprocal trade agreement announcement, its pending legal status and potential implications for ASEAN sourcing and competing exporters.",
  "searchKeywords": [
    "US Vietnam reciprocal trade agreement 2026",
    "US Vietnam trade negotiations concluded December 2026",
    "Vietnam US tariff commitments agreement",
    "ASEAN sourcing US market access",
    "Indian exporters compete Vietnam US suppliers"
  ],
  "readTime": "6 min",
  "sections": [
    {
      "id": "us-vietnam-agreement-status",
      "heading": "What the two governments announced",
      "paragraphs": [
        "The United States and Vietnam announced on 14 December 2026 that negotiations for an Agreement on Reciprocal, Fair and Balanced Trade had reached substantial conclusion. The joint statement describes a negotiating outcome intended to support reciprocal market access and strengthen the trade relationship between the two countries. The parties must still undertake internal processes to prepare the agreement for signature and entry into force.",
        "The announcement should not be treated as an operational free trade agreement or an immediate change in U.S. or Vietnamese import duties. Businesses should continue to apply current tariff schedules, origin rules and customs procedures until the final legal text and implementation notices are published."
      ]
    },
    {
      "id": "us-vietnam-supply-chain",
      "heading": "Why the development matters to ASEAN supply chains",
      "paragraphs": [
        "Vietnam is a significant manufacturing and export base for goods supplied to the United States. The announced framework covers reciprocal market access and industrial and agricultural trade, with the U.S. and Vietnamese statements identifying intended tariff and non-tariff commitments. The actual product effect will depend on final schedules, rules of origin, exclusions and implementation timing.",
        "For buyers, changes in relative treatment of Vietnamese-origin goods could affect sourcing comparisons in textiles and apparel, footwear, electronics, furniture, machinery and agricultural products. For Indian exporters, this is a competitive-monitoring issue, not proof that Vietnamese products already receive new preferences. Transshipment or relabelling should never be used to misstate country of origin."
      ]
    },
    {
      "id": "us-vietnam-business-actions",
      "heading": "Practical actions for exporters and importers",
      "paragraphs": [
        "Indian suppliers competing in the U.S. market should identify product lines where Vietnamese manufacturers are direct competitors and establish current tariff, origin, quality, logistics and price benchmarks. Importers should monitor whether the final agreement changes buyer sourcing decisions and whether new origin documentation or customs procedures will be required after implementation.",
        "Vietnam-based manufacturers and U.S. buyers should wait for the final legal instrument and confirm product-level provisions before recalculating duties. Review origin evidence, production operations and input sourcing so any future preference can be supported. Businesses trading through ASEAN should keep each country's origin and customs requirements distinct; goods do not acquire Vietnamese origin merely by passing through Vietnam. GTI can assist with competitor and market-access assessments. Suppliers should document substantial transformation and input origin, and must not change invoice origin declarations based solely on transit, relabelling or minor assembly."
      ]
    }
  ],
  "faqs": [
    {
      "question": "Has the U.S.–Vietnam reciprocal trade agreement entered into force?",
      "answer": "No. The governments announced substantial conclusion of negotiations on 14 December 2026; signature and entry into force procedures remain pending."
    },
    {
      "question": "Can importers claim the announced tariff concessions now?",
      "answer": "No. Continue to use current tariff treatment until the final agreement is signed, in force and implemented for the relevant product."
    },
    {
      "question": "Why should Indian exporters monitor this agreement?",
      "answer": "It may change the competitive position of Vietnamese-origin goods in the U.S. market, depending on final product commitments and rules of origin."
    }
  ],
  "sources": [
    {
      "label": "The White House — U.S.–Vietnam Joint Statement on Reciprocal, Fair and Balanced Trade, 14 December 2026",
      "url": "https://www.whitehouse.gov/briefings-statements/2026/12/joint-statement-on-an-agreement-between-the-united-states-of-america-and-the-socialist-republic-of-viet-nam-on-reciprocal-fair-and-balanced-trade/"
    },
    {
      "label": "The White House — Fact sheet on the U.S.–Vietnam trade agreement announcement",
      "url": "https://www.whitehouse.gov/fact-sheets/2026/12/fact-sheet-president-donald-j-trump-bolsters-united-states-economic-relationship-with-vietnam-in-historic-trade-deal-strengthening-american-workers/"
    },
    {
      "label": "Vietnam Ministry of Industry and Trade — Joint statement concluding negotiations",
      "url": "https://moit.gov.vn/en/news/viet-nam-and-us-sign-joint-statement-concluding-negotiations-on-the-viet-nam-us-agreement-on-reciprocal-fair-and-balance.html"
    },
    {
      "label": "GTI Insights — India–U.S. Interim Bilateral Trade Agreement",
      "url": "https://www.globaltradeintell.com/insights/india-us-interim-bilateral-trade-agreement-substantial-conclusion-2026"
    },
    {
      "label": "GTI Services — International market research and trade advisory",
      "url": "https://www.globaltradeintell.com/services"
    }
  ]
},
{
  "date": "Dec 21, 2026",
  "dateISO": "2026-12-21",
  "dateModifiedISO": "2026-12-21",
  "autoPublished": true,
  "byline": "Global Trade Intell Research Desk",
  "content": [],
  "slug": "eu-definitive-antidumping-duty-chinese-silico-manganese-welding-wire-2026",
  "title": "EU Imposes Definitive Anti-Dumping Duties on Chinese Silico-Manganese Welding Wire",
  "excerpt": "The EU imposed definitive anti-dumping duties on specified silico-manganese steel welding wire originating in China, with rates from 75.2% to 102.4%. Importers must verify the precise product description, origin and producer category.",
  "category": "Trade Policy",
  "image": euRegulationsImg,
  "imageAvif": euRegulationsAvif,
  "imageWebp": euRegulationsWebp,
  "imageAlt": "Industrial welding wire and European trade compliance documentation",
  "seoTitle": "EU Anti-Dumping Duty on Chinese Silico-Manganese Welding Wire",
  "seoDescription": "Check the EU's definitive 2026 anti-dumping measure on Chinese silico-manganese welding wire, product scope, duty rates and importer actions.",
  "searchKeywords": [
    "EU anti dumping Chinese silico manganese welding wire",
    "EU Regulation 2026/2750 welding wire duty",
    "CN 7229 20 00 silico manganese welding wire",
    "EU welding wire anti dumping duty 102.4 percent",
    "Chinese welding consumables EU import duty"
  ],
  "readTime": "6 min",
  "sections": [
    {
      "id": "welding-wire-definitive-measure",
      "heading": "Definitive anti-dumping duties adopted in December",
      "paragraphs": [
        "The European Commission announced on 17 December 2026 that the EU had imposed definitive anti-dumping duties on specified silico-manganese steel welding wire originating in China. The definitive measure follows an investigation and replaces the earlier provisional stage in accordance with the operative regulation. The duties apply for an initial period of five years, subject to the regulation and any later review.",
        "The rates range from 75.2% for the named producer Changzhou City Yunhe Welding Material Co. Ltd. to 102.4% for the Juli group and all other imports, with 93.1% applying to other cooperating producers listed in the regulation. Importers must use the correct producer category and TARIC additional code rather than apply a single assumed rate to every shipment."
      ]
    },
    {
      "id": "welding-wire-legal-scope",
      "heading": "Product scope: the legal description matters as much as the code",
      "paragraphs": [
        "The measure concerns specified silico-manganese steel welding wire classified under CN code ex 7229 20 00, with TARIC subdivision 7229 20 00 10. The described product has a wire cross-section diameter of 0.6–4 mm, carbon not exceeding 0.2%, silicon from 0.6% to 1.4%, and manganese from 0.9% to 1.9%, subject to the regulation's full product definition.",
        "The “ex” prefix means not every product under the broader tariff heading is covered. Importers should compare diameter, carbon, silicon and manganese composition, product form and origin with the legal text and technical data. A commercial description such as “welding wire” is not enough to decide scope. The goods are used in automotive, construction, aviation, shipbuilding, defence and power-generation applications."
      ]
    },
    {
      "id": "welding-wire-importer-actions",
      "heading": "Practical checks for EU importers and alternative suppliers",
      "paragraphs": [
        "EU importers should review open purchase orders, goods in transit and future contracts for the covered product. Confirm Chinese origin, producer identity, exact CN/TARIC code, applicable rate and any invoice or additional-code requirements. Recalculate landed cost and discuss contractual allocation of trade-remedy duties with the supplier. Do not assume a trader or shipping country changes product origin.",
        "Manufacturers in other countries, including India, may be asked by EU buyers to quote alternative supply. Any opportunity depends on the product meeting the same technical specifications, quality approvals, delivery capability and commercial terms. Suppliers should not claim the EU measure guarantees a market opportunity. GTI can assist with product-scope screening, buyer research and market-entry assessments. Request technical composition certificates and producer identification before booking, because these details determine whether the goods fall within scope and which rate applies."
      ]
    }
  ],
  "faqs": [
    {
      "question": "What is the duty range in the EU measure?",
      "answer": "The definitive rates range from 75.2% to 102.4%, with a separate 93.1% rate for other cooperating producers listed in the regulation."
    },
    {
      "question": "Which product is covered?",
      "answer": "Specified silico-manganese steel welding wire under ex CN 7229 20 00 / TARIC 7229 20 00 10, subject to the regulation's precise technical description."
    },
    {
      "question": "Does the measure apply to every welding wire from China?",
      "answer": "No. Product composition, diameter, form and exact legal product description determine scope; the tariff code alone is not enough."
    }
  ],
  "sources": [
    {
      "label": "European Commission — Definitive anti-dumping duties on silico-manganese welding wire from China, 17 December 2026",
      "url": "https://policy.trade.ec.europa.eu/news/commission-acts-against-imports-silico-manganese-welding-wire-china-2026-12-17_en"
    },
    {
      "label": "Commission Implementing Regulation (EU) 2026/2750 — definitive duties",
      "url": "https://eur-lex.europa.eu/eli/reg_impl/2026/2750/oj"
    },
    {
      "label": "Commission Implementing Regulation (EU) 2026/297 — product-scope and provisional investigation background",
      "url": "https://eur-lex.europa.eu/eli/reg_impl/2026/297/oj"
    },
    {
      "label": "GTI Insights — UK coated-steel anti-dumping investigation",
      "url": "https://www.globaltradeintell.com/insights/uk-coated-steel-anti-dumping-investigation-indian-exporters"
    },
    {
      "label": "GTI Services — Trade-remedy and market-access advisory",
      "url": "https://www.globaltradeintell.com/services"
    }
  ]
},
{
  "date": "Dec 21, 2026",
  "dateISO": "2026-12-21",
  "dateModifiedISO": "2026-12-21",
  "autoPublished": true,
  "byline": "Global Trade Intell Research Desk",
  "content": [],
  "slug": "eu-australia-fta-council-signature-approval-process-december-2026",
  "title": "EU–Australia Free Trade Agreement Moves to Council Approval: What Businesses Should Watch",
  "excerpt": "On 17 December 2026 the European Commission submitted proposals to the Council for signature and conclusion of the EU–Australia Free Trade Agreement and a separate Wine Agreement. The agreements are not yet signed or in force.",
  "category": "Market Trends",
  "image": emergingMarketsImg,
  "imageAvif": emergingMarketsAvif,
  "imageWebp": emergingMarketsWebp,
  "imageAlt": "Trade route map and international shipping documents for EU–Australia commerce",
  "seoTitle": "EU–Australia FTA: Council Approval and Business Preparation",
  "seoDescription": "Understand the EU–Australia FTA's December 2026 Council approval step, expected market-access changes and why current tariffs remain in place until implementation.",
  "searchKeywords": [
    "EU Australia free trade agreement December 2026",
    "EU Australia FTA Council approval signature",
    "Australia EU trade agreement not yet in force",
    "EU Australia tariff elimination 99 percent",
    "Indian exporters competition Australia EU FTA"
  ],
  "readTime": "6 min",
  "sections": [
    {
      "id": "eu-australia-proposal-stage",
      "heading": "A procedural step towards signature—not entry into force",
      "paragraphs": [
        "On 17 December 2026, the European Commission submitted proposals to the Council for the signature and conclusion of the EU–Australia Free Trade Agreement and a separate EU–Australia Wine Agreement. The negotiations had been concluded earlier in March 2026. The December move begins an important institutional approval stage; it does not mean the agreements have already been signed or entered into force.",
        "The FTA requires Council approval for signature, European Parliament consent and the relevant EU conclusion procedures, together with Australia's domestic processes. Businesses should continue to apply current customs duties and regulatory requirements until the final legal instruments are concluded and the agreements' commencement provisions take effect."
      ]
    },
    {
      "id": "eu-australia-market-access",
      "heading": "What the proposed agreement is expected to cover",
      "paragraphs": [
        "The Commission says the agreement would remove tariffs on well over 99% of EU exports to Australia, improve access to Australia's services market, facilitate EU participation in public procurement and protect specified EU geographical indications. It also describes provisions on sustainability, labour and safeguards for sensitive agricultural sectors. These are government projections and negotiated expectations, not tariff changes that importers can claim today.",
        "The Commission has estimated that EU exports to Australia could increase by approximately 15% over the next decade if the agreement enters into force. That is an estimate, not a guaranteed outcome or a forecast for any individual exporter. Product-level tariff schedules, exclusions, rules of origin and relevant standards will determine how a particular business may benefit."
      ]
    },
    {
      "id": "eu-australia-indian-traders",
      "heading": "Why Indian exporters and importers should monitor the process",
      "paragraphs": [
        "The agreement may influence competitive conditions in Australia and the EU for chemicals, automotive products, dairy and food products, industrial goods, critical raw materials and services. If EU-origin goods obtain preferential access to Australia, Indian suppliers competing in the same product segments may face different landed-cost comparisons. Improved Australian access to the EU may also affect sourcing and competition in Europe.",
        "Indian businesses should identify product lines sold into Australia or the EU, record current tariff and origin treatment and monitor final schedules. Do not assume a product receives headline market-access treatment simply because its sector is mentioned. Verify origin, standards, certifications, procurement rules and commencement dates before revising quotations. GTI can assist with destination-market screening and competitor analysis. Monitor Council and Parliament decision records, then compare the final tariff staging and origin rules with the current Australian and EU treatment."
      ]
    }
  ],
  "faqs": [
    {
      "question": "Has the EU–Australia FTA been signed?",
      "answer": "The Commission submitted proposals to the Council on 17 December 2026 for signature and conclusion. The agreements are not yet signed or in force."
    },
    {
      "question": "Can importers use the proposed tariff reductions now?",
      "answer": "No. Current customs duties continue until the required approval, signature, conclusion and entry-into-force steps are completed."
    },
    {
      "question": "Does the Commission's 15% export estimate guarantee growth?",
      "answer": "No. It is an estimate of potential EU export growth over a decade if the agreement enters into force, not a guaranteed result for any company or product."
    }
  ],
  "sources": [
    {
      "label": "European Commission — Proposals for signature and conclusion of the EU–Australia FTA, 17 December 2026",
      "url": "https://policy.trade.ec.europa.eu/news/commission-presents-council-landmark-eu-australia-trade-agreement-2026-12-17_en"
    },
    {
      "label": "Council of the European Union — Proposal for a Council decision on signature of the EU–Australia FTA",
      "url": "https://data.consilium.europa.eu/doc/document/ST-17424-2026-INIT/en/pdf"
    },
    {
      "label": "European Commission — EU trade relations with Australia",
      "url": "https://policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/australia_en"
    },
    {
      "label": "GTI Insights — Canada–India CEPA business preparation",
      "url": "https://www.globaltradeintell.com/insights/canada-india-cepa-negotiations-concluded-business-preparation-2026"
    },
    {
      "label": "GTI Services — International market research and trade advisory",
      "url": "https://www.globaltradeintell.com/services"
    }
  ]
},
{
  slug: "eu-pharmaceutical-legislation-2026-entry-into-force-implementation",
  title: "EU Pharmaceutical Reform Enters into Force: What Medicine Suppliers Should Prepare",
  excerpt: "The EU's new human-medicines framework entered into force on 23 December 2026, but most provisions apply later. Manufacturers, marketing-authorisation holders and suppliers should map the phased implementation rather than treat the entire reform as immediately applicable.",
  category: "Compliance",
  date: "Dec 28, 2026",
  dateISO: "2026-12-28",
  dateModifiedISO: "2026-12-28",
  autoPublished: true,
  image: euRegulationsImg,
  imageAvif: euRegulationsAvif,
  imageWebp: euRegulationsWebp,
  imageAlt: "European medicines regulatory documents and pharmaceutical supply chain planning",
  seoTitle: "EU Pharmaceutical Reform 2026: Implementation Timeline",
  seoDescription: "Understand the EU human-medicines reform that entered into force on 23 December 2026, its phased application dates and practical preparation for suppliers.",
  searchKeywords: [
    "EU pharmaceutical legislation 2026",
    "Regulation EU 2026/2648 implementation date",
    "Directive EU 2026/2649 medicines",
    "EU medicines shortage prevention obligations",
    "EU pharmaceutical suppliers compliance 2028"
  ],
  byline: "Global Trade Intell Research Desk",
  readTime: "6 min",
  content: [],
  sections: [
    {
      id: "eu-pharma-reform-entry-into-force",
      heading: "Entry into force is not the same as full application",
      paragraphs: [
        "The EU's reformed human-medicines framework entered into force on 23 December 2026. It consists principally of Regulation (EU) 2026/2648, covering authorisation and supervision of medicinal products for human use and the European Medicines Agency, and Directive (EU) 2026/2649, establishing the Union code for human medicines. Both texts were published in the Official Journal on 3 December 2026. The reform replaces major parts of the previous EU pharmaceutical framework and also amends related legislation.",
        "Businesses should not interpret 23 December as the date when every new requirement became operational. The legislation uses a phased timetable. Some measures apply immediately, while other provisions begin after six or twelve months and the general application of the Regulation is scheduled for 24 December 2028. The Directive also requires Member States to align national law during the implementation period."
      ]
    },
    {
      id: "eu-pharma-reform-phased-timeline",
      heading: "What applies first, and what follows later?",
      paragraphs: [
        "The European Commission and EMA identify immediate provisions that include regulatory sandboxes, selected antimicrobial-resistance incentives and subscription arrangements, certain security-of-supply measures, international regulatory cooperation and EMA grants. Shortage-monitoring and management provisions are scheduled to apply six months after entry into force, while specified access provisions for new medicines follow after twelve months. The general application date for the Regulation is 24 December 2028. Certain orphan-medicine register and legacy-product environmental assessment provisions follow later.",
        "The EMA's 8 December FAQ explains that the Commission, EMA and national authorities are still developing guidance, delegated and implementing acts, and the practical systems needed for consistent application. The FAQ is expressly not exhaustive or definitive guidance. Companies should therefore track later official guidance rather than infer detailed operating procedures from high-level summaries."
      ]
    },
    {
      id: "eu-pharma-reform-supplier-actions",
      heading: "Practical preparation for manufacturers, exporters and EU importers",
      paragraphs: [
        "EU marketing-authorisation holders and responsible operators should map each product and activity against the legal text, identify which obligations apply immediately or on later dates, and assign responsibility for regulatory submissions, shortage notifications, supply-continuity planning and environmental information. The EMA describes stronger expectations around continuity of supply, advance notification of shortages or withdrawals, and shortage-prevention plans for prescription medicines; the precise duties and dates must be checked against the applicable provisions.",
        "Manufacturers and exporters outside the EU are not automatically subject to every obligation imposed on EU marketing-authorisation holders. However, EU customers may request stronger evidence on manufacturing continuity, product information, environmental assessments, quality systems and shortage-risk controls. Review technical agreements and supply contracts, confirm who holds each regulatory responsibility, and avoid promising compliance based only on a summary. GTI can assist with trade-side market-access and supplier-document readiness reviews; product authorisation and legal interpretation should remain with qualified regulatory specialists."
      ]
    }
  ],
  faqs: [
    {
      question: "Did the entire EU pharmaceutical reform apply on 23 December 2026?",
      answer: "No. The legislation entered into force on that date, but application is phased. The general application date for the Regulation is 24 December 2028, with some provisions applying earlier."
    },
    {
      question: "Which EU medicines are covered?",
      answer: "The framework concerns medicinal products for human use. The exact scope, exclusions and obligations must be checked in Regulation (EU) 2026/2648 and Directive (EU) 2026/2649."
    },
    {
      question: "Are non-EU exporters directly responsible for every new EU obligation?",
      answer: "Not necessarily. Many duties attach to EU marketing-authorisation holders or other defined operators. Non-EU suppliers should confirm their role and contractual responsibilities with their EU customers."
    },
    {
      question: "Where should businesses monitor implementation guidance?",
      answer: "Use the European Commission's pharmaceutical legislation implementation page and the EMA's dedicated reform pages and guidance updates."
    }
  ],
  sources: [
    { label: "European Commission — New EU pharmaceutical legislation and key dates", url: "https://health.ec.europa.eu/medicinal-products/new-eu-pharmaceutical-legislation-2026_en" },
    { label: "European Medicines Agency — New EU pharmaceutical legislation and implementation timeline", url: "https://www.ema.europa.eu/en/human-regulatory-overview/new-eu-pharmaceutical-legislation" },
    { label: "EUR-Lex — Directive (EU) 2026/2649", url: "https://eur-lex.europa.eu/eli/dir/2026/2649/oj" },
    { label: "EUR-Lex — Regulation (EU) 2026/2648", url: "https://eur-lex.europa.eu/eli/reg/2026/2648/oj" },
    { label: "EMA — FAQ on the reform of EU pharmaceutical legislation, 8 December 2026", url: "https://www.ema.europa.eu/en/documents/other/frequently-asked-questions-faq-reform-eu-pharmaceutical-legislation_en.pdf" },
    { label: "GTI Services — International trade and compliance advisory", url: "https://www.globaltradeintell.com/services" }
  ]
},
{
  slug: "australia-flighted-spongy-moth-vessel-surveillance-2027",
  title: "Australia Begins 2027 Flighted Spongy Moth Vessel Surveillance from 1 January",
  excerpt: "Australia's biosecurity authority will run heightened Flighted Spongy Moth Complex surveillance from 1 January to 31 May 2027. Vessel masters and shipping agents should prepare for targeted questionnaires and possible inspection directions.",
  category: "Compliance",
  date: "Dec 28, 2026",
  dateISO: "2026-12-28",
  dateModifiedISO: "2026-12-28",
  autoPublished: true,
  image: supplyChainImg,
  imageAvif: supplyChainAvif,
  imageWebp: supplyChainWebp,
  imageAlt: "Cargo vessel and containers prepared for Australian maritime biosecurity checks",
  seoTitle: "Australia 2027 Flighted Spongy Moth Vessel Checks",
  seoDescription: "Australia's DAFF starts seasonal Flighted Spongy Moth vessel surveillance on 1 January 2027. See MARS questionnaire, inspection and pre-arrival actions.",
  searchKeywords: [
    "Australia Flighted Spongy Moth 2027",
    "Australia vessel biosecurity inspection January 2027",
    "DAFF notice 213-2026 FSMC",
    "MARS FSMC questionnaire shipping agents",
    "Australian seasonal pest vessel surveillance"
  ],
  byline: "Global Trade Intell Research Desk",
  readTime: "6 min",
  content: [],
  sections: [
    {
      id: "australia-fsmc-2027-surveillance",
      heading: "Seasonal surveillance starts on 1 January 2027",
      paragraphs: [
        "Australia's Department of Agriculture, Fisheries and Forestry (DAFF) issued Industry Advice Notice 213-2026 on 23 December 2026, confirming the start of its 2027 heightened vessel-surveillance period for Flighted Spongy Moth Complex (FSMC), previously referred to as Asian Gypsy Moth. The surveillance window is scheduled to run from 1 January to 31 May 2027. The notice is directed to vessel masters and shipping agents representing international commercial and non-commercial vessels seeking Australian biosecurity clearance.",
        "The measure is a seasonal biosecurity assessment and inspection programme, not a blanket import ban or a new tariff. FSMC may be carried on vessel hulls and rigging, cargo containers and vehicles. DAFF says the aim is to identify and manage pest risks before arrival where possible, reducing the need for more extensive intervention after a vessel reaches Australia."
      ]
    },
    {
      id: "australia-fsmc-mars-process",
      heading: "How the targeted vessel process works",
      paragraphs: [
        "After pre-arrival reporting is submitted, the Maritime and Aircraft Reporting System (MARS) will email a FSMC questionnaire to vessels selected for further assessment. The vessel master or shipping agent should complete the questionnaire and monitor communications from DAFF's National Maritime Centre. If an inspection or a specific risk-mitigation measure is required, the direction will be communicated through the Biosecurity Status Document issued via MARS.",
        "DAFF asks masters and crew to remain vigilant for FSMC and report suspected detections promptly. The authority also reminds vessel operators to read and retain the current Biosecurity Status Document on board and report relevant changes during the voyage. Seasonal assessment and inspection activities are chargeable under DAFF's charging arrangements, so operators should factor possible inspection costs and operational time into voyage planning."
      ]
    },
    {
      id: "australia-fsmc-practical-checklist",
      heading: "Actions for shipping agents, carriers and cargo interests",
      paragraphs: [
        "Before a vessel departs for Australia, confirm that the required pre-arrival report has been lodged in MARS and that the contact details for the master and shipping agent are current. Review the vessel's route and seasonal exposure, inspect accessible hull, rigging, deck, cargo and container areas for hitchhiking pests, and ensure the crew knows the reporting procedure. Where a vessel receives an FSMC questionnaire, return it accurately and within the requested timeframe.",
        "Cargo owners and importers should coordinate with the carrier and agent rather than assume that every shipment will be inspected or that every vessel will receive the questionnaire. Keep the latest Biosecurity Status Document and any directions available to the operational team. If a suspected pest is found, follow DAFF's containment and reporting instructions and seek specialist advice before handling specimens. GTI can help importers review destination-market and shipping-document readiness, while vessel-specific biosecurity directions should be confirmed directly with DAFF."
      ]
    }
  ],
  faqs: [
    {
      question: "When does Australia's 2027 FSMC surveillance period run?",
      answer: "DAFF schedules the heightened surveillance window from 1 January through 31 May 2027."
    },
    {
      question: "Will every vessel receive an FSMC questionnaire?",
      answer: "No. MARS emails the questionnaire to vessels targeted after pre-arrival reporting. DAFF communicates any inspection or mitigation directions through the Biosecurity Status Document."
    },
    {
      question: "Does the notice impose a new import tariff or blanket cargo restriction?",
      answer: "No. It concerns seasonal vessel biosecurity surveillance and possible inspection or mitigation measures."
    },
    {
      question: "Who should complete the MARS process?",
      answer: "Vessel masters and shipping agents are responsible for the relevant pre-arrival reporting and any targeted questionnaire or directions."
    }
  ],
  sources: [
    { label: "DAFF — Industry Advice Notice 213-2026, 23 December 2026", url: "https://www.agriculture.gov.au/biosecurity-trade/import/industry-advice/2026/213-2026" },
    { label: "DAFF — Commercial vessel biosecurity reporting", url: "https://www.agriculture.gov.au/biosecurity/avm/vessels/commercial-vessels" },
    { label: "DAFF — Maritime and Aircraft Reporting System (MARS)", url: "https://www.agriculture.gov.au/biosecurity/avm/vessels/mars" },
    { label: "DAFF — MARS User Guide for international vessels", url: "https://www.agriculture.gov.au/sites/default/files/documents/mars-user-guide.pdf" },
    { label: "GTI Services — International trade and compliance advisory", url: "https://www.globaltradeintell.com/services" }
  ]
},
{
  slug: "us-lamb-meat-global-safeguard-trq-recommendations-december-2026",
  title: "USITC Recommends Lamb Meat Tariff-Rate Quota: Presidential Decision Pending",
  excerpt: "The USITC recommended a four-year tariff-rate quota remedy in its global safeguard investigation of imported lamb meat. The President will decide whether any relief is imposed, so the recommendation is not yet an operative tariff.",
  category: "Trade Policy",
  date: "Dec 28, 2026",
  dateISO: "2026-12-28",
  dateModifiedISO: "2026-12-28",
  autoPublished: true,
  image: emergingMarketsImg,
  imageAvif: emergingMarketsAvif,
  imageWebp: emergingMarketsWebp,
  imageAlt: "International meat trade and customs documentation for cross-border food shipments",
  seoTitle: "US Lamb Meat Safeguard: USITC TRQ Recommendation 2026",
  seoDescription: "The USITC proposed a four-year lamb meat tariff-rate quota on 23 December 2026. Understand the recommendation, product scope and pending presidential decision.",
  searchKeywords: [
    "US lamb meat safeguard investigation 2026",
    "USITC lamb meat tariff rate quota recommendation",
    "Section 201 lamb meat imports",
    "US lamb imports Australia New Zealand quota",
    "US President lamb safeguard decision January 2027"
  ],
  byline: "Global Trade Intell Research Desk",
  readTime: "6 min",
  content: [],
  sections: [
    {
      id: "us-lamb-safeguard-recommendation",
      heading: "USITC recommends a four-year remedy; it is not yet in force",
      paragraphs: [
        "On 23 December 2026, the United States International Trade Commission (USITC) announced remedy recommendations in its global safeguard investigation of fresh, chilled and frozen lamb meat. Three Commissioners recommended that the President consider a four-year tariff-rate quota (TRQ), with three quantity bands and additional ad valorem rates of 12.5%, 22% and 30%. The recommendation also proposes annual quota growth and country allocations reflecting historical market share, including 73% for Australia, 26% for New Zealand and 1% for all other sources.",
        "These figures describe the Commission's recommendation, not a tariff currently payable at the US border. The President makes the final decision on whether to provide relief and, if so, its form and amount. The USITC stated that it would send its final report to the President by 11 January 2027. Importers should therefore avoid changing customs declarations or landed-cost calculations solely on the basis of the recommendation."
      ]
    },
    {
      id: "us-lamb-safeguard-product-scope",
      heading: "Product scope and the distinction from anti-dumping duties",
      paragraphs: [
        "The investigation concerns fresh, chilled or frozen lamb meat. The USITC describes the proceeding as a global safeguard investigation under Section 201 of the Trade Act of 1974. Unlike anti-dumping or countervailing duty proceedings, a Section 201 safeguard does not require a finding of unfair pricing or foreign subsidies. It examines whether increased imports are a substantial cause of serious injury, or threat of serious injury, to the domestic industry producing like or directly competitive goods.",
        "The Commission's recommendation includes details on tariff bands, country allocations, exclusions and monitoring against possible circumvention. It also recommends that the proposed additional tariffs generally not be stacked on top of other additional tariffs, subject to the stated exception for anti-dumping and countervailing duties. The final presidential action may differ from the recommendation, so the operative proclamation and customs implementation instructions will control if relief is adopted."
      ]
    },
    {
      id: "us-lamb-safeguard-business-actions",
      heading: "What exporters and importers should do now",
      paragraphs: [
        "US importers of lamb meat should monitor the President's decision, the final USITC report and any subsequent Customs and Border Protection implementation notice. Review product descriptions and tariff classifications against the investigation's precise scope, and avoid assuming that other sheep meat or unrelated meat products are covered merely because they compete in the market. Australian and New Zealand exporters should follow any later quota-administration arrangements if the President adopts a TRQ.",
        "Suppliers in other countries, including India, should treat the proceeding as a market-monitoring development rather than a confirmed new barrier or a guaranteed export opportunity. Buyers may reassess sourcing if the final measure changes relative landed costs, but actual effects will depend on the final remedy, product coverage, quota allocation and existing trade preferences. GTI can assist with market-access screening and competitor monitoring. Revisit quotations only after the final legal action and US customs guidance are published."
      ]
    }
  ],
  faqs: [
    {
      question: "Has the United States imposed the recommended lamb meat TRQ?",
      answer: "No. The USITC made recommendations on 23 December 2026. The President retains the final decision on whether to impose relief and its form and amount."
    },
    {
      question: "Which products are covered by the investigation?",
      answer: "The USITC identifies fresh, chilled and frozen lamb meat. Businesses should check the investigation documents for the precise scope."
    },
    {
      question: "What are the recommended tariff rates?",
      answer: "The recommended TRQ has three quantity bands with rates of 12.5%, 22% and 30%. They are proposed remedy rates, not currently operative duties."
    },
    {
      question: "When is the USITC report due?",
      answer: "The USITC says it will send its final report to the President by 11 January 2027."
    }
  ],
  sources: [
    { label: "USITC — Remedy recommendations in the lamb meat safeguard investigation, 23 December 2026", url: "https://www.usitc.gov/press_room/news_release/2026/er1223_69710.htm" },
    { label: "USITC — Lamb Meat Global Safeguard Investigation, TA-201-080", url: "https://www.usitc.gov/investigations/import_injury/fact_sheets_usitc_global_safeguard_investigations/lamb_meat_ta-201-80" },
    { label: "USITC — What is Section 201 of the Trade Act of 1974?", url: "https://www.usitc.gov/faq/question/what_section_201_trade_act_1974.htm" },
    { label: "GTI Services — International trade and market-access advisory", url: "https://www.globaltradeintell.com/services" }
  ]
},


{
  slug: "india-dgft-it-hardware-import-management-system-2027",
  title: "India's DGFT Sets 2027 Authorisation Process for Restricted IT Hardware Imports",
  excerpt: "DGFT Policy Circular No. 03/2026-27 sets the 2027 application window and authorisation validity for restricted laptops, tablets, servers and specified computers under the Import Management System.",
  category: "Compliance",
  date: "Dec 28, 2026",
  dateISO: "2026-12-28",
  dateModifiedISO: "2026-12-28",
  autoPublished: true,
  image: aiTradeDataImg,
  imageAvif: aiTradeDataAvif,
  imageWebp: aiTradeDataWebp,
  imageAlt: "IT hardware procurement and import compliance planning for laptops, tablets and servers",
  seoTitle: "DGFT IT Hardware Import Authorisation 2027",
  seoDescription: "DGFT's 2027 IT hardware Import Management System runs from 23 December 2026 to 15 December 2027. Check validity, covered products and importer actions.",
  searchKeywords: [
    "DGFT IT hardware import authorisation 2027",
    "Import Management System laptops tablets servers India",
    "Policy Circular 03/2026-27 DGFT",
    "restricted IT hardware imports HSN 8471",
    "India laptop server import licence 2027"
  ],
  byline: "Global Trade Intell Research Desk",
  readTime: "6 min",
  content: [],
  sections: [
    {
      id: "dgft-ims-2027-procedure",
      heading: "DGFT opens the 2027 Import Management System window",
      paragraphs: [
        "The Directorate General of Foreign Trade (DGFT) issued Policy Circular No. 03/2026-27 dated 21 December 2026, prescribing the procedure for the Import Management System (IMS) for restricted IT hardware during calendar year 2027. The circular continues the authorisation framework for specified products under HSN 8471. It does not remove the restricted-import policy; importers must obtain the applicable authorisation unless a notified exemption applies.",
        "The 2027 application portal opened on 23 December 2026 and is scheduled to remain available until 15 December 2027. Authorisations issued under the system are valid from 1 January to 31 December 2027. DGFT permits multiple applications during the year and allows amendment requests during the validity of an authorisation. The circular also states that MeitY may undertake a mid-term review and that DGFT may amend or withdraw the procedure based on policy requirements."
      ]
    },
    {
      id: "dgft-ims-2027-products",
      heading: "Which products and importers are affected?",
      paragraphs: [
        "The procedure covers laptops, tablets, all-in-one personal computers, ultra-small form-factor computers and servers falling within the specified HSN 8471 scope. The underlying restriction originated in DGFT Notification No. 23/2023 and related amendments. Importers should check the precise ITC(HS) tariff item and policy condition rather than rely only on a commercial product name.",
        "The original restriction contains defined exemptions, including limited personal imports, specified research and development or testing consignments, repair-and-return cases and certain equipment that is an essential part of a capital good. DGFT's earlier Policy Circular No. 06/2023-24 also clarified that certain SEZ and EOU/EHTP/STPI/BTP units may import the specified hardware without restricted-import authorisation for captive consumption, and that spares, parts, assemblies and components are not covered by the same restriction. These exemptions are conditional; importers should verify the current notification wording and their exact use case before relying on them."
      ]
    },
    {
      id: "dgft-ims-2027-importer-checklist",
      heading: "Practical checklist before placing 2027 import orders",
      paragraphs: [
        "First, map each product model and configuration to the correct ITC(HS) classification and confirm whether it falls within the restricted list. Second, identify whether the importer qualifies for a specific exemption and retain the supporting evidence, such as end-use, captive-consumption or repair documentation. Third, submit the IMS application with quantities and other required details early enough to align authorisation validity with the planned Bill of Entry. Fourth, monitor the authorisation for amendments and ensure the quantity, product description and validity period match the shipment documents.",
        "Importers should not assume that a 2026 authorisation automatically covers 2027 imports. Confirm the applicable 2027 authorisation before shipment and coordinate the authorisation details with the customs broker. GTI can assist with import-policy review, documentation readiness and shipment-side compliance coordination; the final classification and eligibility decision should be supported by the applicable tariff entries and DGFT instruments."
      ]
    }
  ],
  faqs: [
    {
      question: "When can importers apply for the 2027 IT hardware authorisation?",
      answer: "The portal opened on 23 December 2026 and is scheduled to remain open until 15 December 2027."
    },
    {
      question: "How long is a 2027 IMS authorisation valid?",
      answer: "The circular states that authorisations issued under the system are valid from 1 January to 31 December 2027."
    },
    {
      question: "Can an importer submit more than one application?",
      answer: "Yes. DGFT's 2027 procedure permits multiple applications during the year and allows amendment requests during the authorisation's validity."
    },
    {
      question: "Are all IT products under HSN 8471 restricted?",
      answer: "No. The restriction applies to specified product descriptions and tariff items. Importers must check the exact ITC(HS) entry, policy condition and any applicable exemption."
    }
  ],
  sources: [
    { label: "DGFT — Policy Circular No. 03/2026-27, 21 December 2026 (2027 IMS procedure)", url: "https://content.dgft.gov.in/Website/dgftprod/c3f51fab-92d3-4936-bded-251787ab6f80/Policy%20circular%20no.%2003%20dated%2021.12.2026.pdf" },
    { label: "DGFT — Notification No. 23/2023, 3 August 2023 (restricted IT hardware policy)", url: "https://content.dgft.gov.in/Website/dgftprod/92df276a-d49b-43b5-809b-ea2a3ff8c481/Notification%20No.%2023%20dated%2003.08.2023%20Eng-1%20%281%29.pdf" },
    { label: "DGFT — Policy Circular No. 06/2023-24, 19 October 2023 (IMS clarifications)", url: "https://content.dgft.gov.in/Website/dgftprod/7d029b5d-3992-4034-891d-13a3a69aaa64/Policy%20Circular%2006%20dated%2019-10-2023-.pdf" },
    { label: "GTI Services — Import compliance and documentation advisory", url: "https://www.globaltradeintell.com/services" }
  ]
},


{
  slug: "india-hfc-r125-antidumping-duty-china-december-2026",
  title: "India Imposes Five-Year Anti-Dumping Duty on HFC Component R-125 from China",
  excerpt: "CBIC Notification No. 40/2026-Customs (ADD), dated 22 December 2026, imposes producer-specific anti-dumping duties on HFC Component R-125 of Chinese origin. The applicable amount depends on the producer and supporting invoice declaration.",
  category: "Trade Policy",
  date: "Dec 28, 2026",
  dateISO: "2026-12-28",
  dateModifiedISO: "2026-12-28",
  autoPublished: true,
  image: aiTradeDataImg,
  imageAvif: aiTradeDataAvif,
  imageWebp: aiTradeDataWebp,
  imageAlt: "Refrigerant chemical supply chain and customs import documentation",
  seoTitle: "India ADD on HFC R-125 from China: 2026 Duty Rates",
  seoDescription: "India's 22 December 2026 notification imposes five-year anti-dumping duty on HFC R-125 from China, with producer-specific USD/MT rates and invoice conditions.",
  searchKeywords: [
    "India anti dumping duty HFC R-125 China",
    "Notification 40/2026 Customs ADD HFC 125",
    "HFC R-125 import duty India December 2026",
    "HFC 125 producer specific anti dumping rates",
    "HS 38276300 anti dumping duty India"
  ],
  byline: "Global Trade Intell Research Desk",
  readTime: "6 min",
  content: [],
  sections: [
    {
      id: "hfc-r125-add-notification",
      heading: "CBIC imposes anti-dumping duty from 22 December 2026",
      paragraphs: [
        "The Ministry of Finance issued Notification No. 40/2026-Customs (ADD) on 22 December 2026, imposing anti-dumping duty on Hydrofluorocarbon (HFC) Component R-125 originating in China and imported into India. The product is listed under tariff item 3827 63 00. The notification follows DGTR's final findings dated 23 September 2026 and imposes the duty for five years from publication in the Official Gazette, unless it is revoked, superseded or amended earlier.",
        "R-125, also known as HFC-125 or pentafluoroethane, is used mainly as a component in refrigerant blends such as R-410 and R-407 for residential and commercial cooling applications. The duty is not a single flat rate: the Gazette specifies producer-wise amounts in US dollars per metric tonne, with a residual rate for other producers."
      ]
    },
    {
      id: "hfc-r125-duty-rates",
      heading: "Producer-specific duty amounts and invoice declaration",
      paragraphs: [
        "The notified rates are USD 92/MT for Ruyuan Dongyangguang Fluorine Co., Ltd.; USD 1,254/MT for Shandong Dongyue Refrigerants Co., Ltd.; USD 743/MT for Sinochem Environmental Protection Chemicals (Taicang) Co., Ltd.; and USD 903/MT for Zibo Feiyuan Chemical Co., Ltd. The rate for any other producer from China is USD 1,335/MT. The notification also specifies USD 1,335/MT where goods originate in a country other than China but are exported from China.",
        "For the four named producers, the individual rate is conditional on the customs authorities receiving a valid commercial invoice with a dated and signed declaration from an officer of the issuing entity certifying the quantity of R-125 sold for export to India and the Chinese manufacturer. If that invoice declaration is not presented, the residual rate for other producers applies. Importers should therefore check both actual manufacturing origin and export route, not just the country shown on the shipment documents."
      ]
    },
    {
      id: "hfc-r125-importer-actions",
      heading: "What Indian importers should verify before filing the Bill of Entry",
      paragraphs: [
        "Before shipment, confirm that the goods meet the precise product description in the notification, identify the actual manufacturer, establish country of origin and country of export, and obtain the required invoice declaration where a named producer rate is claimed. Match the commercial invoice, packing list, bill of lading, certificate of origin and technical product documents. Keep the producer identity and supporting evidence available for customs verification.",
        "The notification notes that customs classification is indicative and that duty follows the product description. It also refers to historical tariff items 2903 39 19, 2903 42 00 and 2903 44 00 in addition to the current tariff item. Do not assume a different tariff code by itself removes the measure. Importers should also check the separate DGFT import authorisation and Ozone Cell requirements applicable to restricted HFC imports. GTI can assist with import-policy and documentation-readiness reviews; confirm the final classification and assessment with the relevant customs and regulatory professionals."
      ]
    }
  ],
  faqs: [
    {
      question: "When did India's HFC R-125 anti-dumping duty take effect?",
      answer: "Notification No. 40/2026-Customs (ADD) is dated 22 December 2026 and applies from publication in the Official Gazette."
    },
    {
      question: "What is the duty rate for HFC R-125 from China?",
      answer: "The rate is producer-specific, ranging from USD 92/MT to USD 1,335/MT. The applicable amount depends on the manufacturer and the invoice declaration condition."
    },
    {
      question: "Can a named producer claim its individual rate without the prescribed invoice declaration?",
      answer: "No. The notification makes the individual rates conditional on a valid commercial invoice with a dated and signed manufacturer declaration. Otherwise, the residual rate applies."
    },
    {
      question: "Does the tariff code alone decide whether the duty applies?",
      answer: "No. The notification says tariff classification is indicative; the product description governs the scope of the measure."
    }
  ],
  sources: [
    { label: "CBIC — Notification No. 40/2026-Customs (ADD), 22 December 2026", url: "https://egazette.gov.in/WriteReadData/2026/278998.pdf" },
    { label: "DGTR — HFC Component R-125 investigation and final findings record", url: "https://dgtr.gov.in/en/anti-dumping-cases/anti-dumping-investigation-concerning-imports-hydrofluorocarbon-hfc-component-r" },
    { label: "DGTR — Final Findings, 23 September 2026 (Case AD(OI)-31/2025)", url: "https://dgtr.gov.in/sites/default/files/2026-09/Final%20Findings%20NCV_English%20-HFC%20125.pdf" },
    { label: "Ozone Cell, MoEFCC — HFC licensing system and DGFT import/export authorisations", url: "https://ozonecell.nic.in/wp-content/uploads/2024/09/1-26th-edition-of-The-Montreal-Protocol-India%E2%80%99s-Success-Story.pdf" },
    { label: "GTI Services — Import compliance and documentation advisory", url: "https://www.globaltradeintell.com/services" }
  ]
},
{
  slug: "india-decor-paper-antidumping-duty-extended-june-2027",
  title: "India Extends Anti-Dumping Duty on Chinese Decor Paper to 26 June 2027",
  excerpt: "Notification No. 41/2026-Customs (ADD) moves the existing anti-dumping duty expiry date for specified Chinese decor paper from 26 March to 26 June 2027. It extends the existing measure; it does not create a new duty rate.",
  category: "Trade Policy",
  date: "Dec 28, 2026",
  dateISO: "2026-12-28",
  dateModifiedISO: "2026-12-28",
  autoPublished: true,
  image: supplyChainImg,
  imageAvif: supplyChainAvif,
  imageWebp: supplyChainWebp,
  imageAlt: "Decorative laminate paper rolls in an industrial paper supply chain",
  seoTitle: "India Extends Chinese Decor Paper ADD to June 2027",
  seoDescription: "CBIC Notification 41/2026 extends India's existing anti-dumping duty on specified Chinese decor paper until 26 June 2027. Check product scope and importer actions.",
  searchKeywords: [
    "India decor paper anti dumping duty extension 2027",
    "Notification 41/2026 Customs ADD decor paper",
    "Chinese decor paper import duty India June 2027",
    "decorative laminate base paper India customs",
    "HS 4805 91 00 decor paper anti dumping"
  ],
  byline: "Global Trade Intell Research Desk",
  readTime: "5 min",
  content: [],
  sections: [
    {
      id: "decor-paper-add-extension",
      heading: "Existing duty period extended by three months",
      paragraphs: [
        "The Ministry of Finance issued Notification No. 41/2026-Customs (ADD) on 22 December 2026. It amends the existing anti-dumping duty notification No. 77/2021-Customs (ADD), dated 27 December 2021, by replacing the previous end date of 26 March 2027 with 26 June 2027. The notification extends the period of the existing measure; it does not announce a new duty rate or a fresh product scope.",
        "The measure concerns specified decor paper originating in or exported from China PR. The extension follows the ongoing sunset review conducted by the Directorate General of Trade Remedies (DGTR). Importers should distinguish the Ministry of Finance's customs notification, which changes the operative expiry date, from DGTR's review process and recommendations."
      ]
    },
    {
      id: "decor-paper-product-scope",
      heading: "Product description matters more than a broad commercial label",
      paragraphs: [
        "The DGTR review describes the product under consideration as uncoated paper in reel form, generally 40–130 GSM, with specified absorbency, wet tensile strength and porosity characteristics, containing titanium dioxide or pigments as filler. It is used as base paper for high-pressure or low-pressure decorative laminates and includes specified surfacing, liner, barrier, shuttering, overlay and print-base papers. Printed decor paper classifiable under heading 4811 is excluded from the described scope.",
        "The review identifies tariff classifications including 4805 91 00 and 4802 20 90, but also states that tariff codes are indicative and the product description defines the scope. An importer should not assume that every decorative paper product is covered, or that a different tariff heading automatically excludes a product. Technical specifications and intended use need to be checked against the complete legal description."
      ]
    },
    {
      id: "decor-paper-importer-actions",
      heading: "Practical checks for Indian importers and buyers",
      paragraphs: [
        "Importers should review open purchase orders and shipments scheduled between March and June 2027, confirm whether the paper matches the notified technical scope, and check the applicable producer, exporter and country conditions in the principal notification as amended. Recalculate landed cost using the current notified duty table rather than relying on an old quotation or an earlier Bill of Entry. If the product is borderline, retain its GSM, absorbency, tensile strength, porosity, filler composition, reel format and end-use records for a defensible classification and scope assessment.",
        "The December amendment only changes the expiry date. It should not be read as a confirmation that the duty will remain in force after 26 June 2027; a further legal instrument or outcome of the review may alter the position. GTI can assist with import-side document checks and trade-remedy monitoring, while importers should confirm the current notification and assessment with their customs broker or trade-remedy adviser before shipment."
      ]
    }
  ],
  faqs: [
    {
      question: "What date does the decor paper anti-dumping duty now run until?",
      answer: "Notification No. 41/2026-Customs (ADD) changes the stated end date to 26 June 2027."
    },
    {
      question: "Does the December notification impose a new duty rate?",
      answer: "No. It amends the expiry date in the existing Notification No. 77/2021-Customs (ADD); it does not set a new rate."
    },
    {
      question: "Are all types of decorative paper covered?",
      answer: "No. The DGTR description is specific to uncoated paper in reel form with defined technical characteristics and includes exclusions, including printed decor paper classifiable under heading 4811."
    },
    {
      question: "Are the HS codes conclusive for determining scope?",
      answer: "No. The DGTR review says tariff codes are indicative. The detailed product description and characteristics determine whether the goods fall within the measure."
    }
  ],
  sources: [
    { label: "CBIC — Notification No. 41/2026-Customs (ADD), 22 December 2026", url: "https://egazette.gov.in/WriteReadData/2026/279008.pdf" },
    { label: "DGTR — Decor Paper anti-dumping investigation and sunset review record", url: "https://dgtr.gov.in/en/anti-dumping-cases/anti-dumping-investigation-concerning-imports-decor-paper-originating-or" },
    { label: "DGTR — Initiation of 2026 sunset review, 23 June 2026", url: "https://dgtr.gov.in/sites/default/files/2026-06/Initiation%20Notification%20Decor%20Paper%20English.pdf" },
    { label: "GTI Services — Import compliance and documentation advisory", url: "https://www.globaltradeintell.com/services" }
  ]
},


{
  slug: "australia-mars-vessel-reporting-bwms-24-7-contact-requirements-2027",
  title: "Australia Updates MARS Vessel Reporting and 24/7 Contact Requirements for 2027",
  excerpt: "DAFF has updated accepted ballast-water management system lists and MARS reporting forms, while a separate notice changes the prescribed 24/7 contact details for international vessel and aircraft operators. The contact update must be supplied by 15 March 2027.",
  category: "Compliance",
  date: "Dec 28, 2026",
  dateISO: "2026-12-28",
  dateModifiedISO: "2026-12-28",
  autoPublished: true,
  image: supplyChainImg,
  imageAvif: supplyChainAvif,
  imageWebp: supplyChainWebp,
  imageAlt: "International vessel and maritime biosecurity reporting documentation",
  seoTitle: "Australia MARS Vessel Reporting and 24/7 Contacts 2027",
  seoDescription: "Australia's DAFF updated MARS ballast-water reporting lists and 24/7 contact requirements. See the 15 March 2027 deadline and vessel operator actions.",
  searchKeywords: [
    "Australia MARS vessel reporting changes 2027",
    "DAFF Notice 212-2026 ballast water management systems",
    "Australia 24/7 contact information vessel operators",
    "DAFF Notice 210-2026 15 March 2027",
    "Australian vessel pre-arrival reporting MARS"
  ],
  byline: "Global Trade Intell Research Desk",
  readTime: "6 min",
  content: [],
  sections: [
    {
      id: "australia-mars-bwms-updates",
      heading: "MARS and ballast-water reporting lists updated",
      paragraphs: [
        "Australia's Department of Agriculture, Fisheries and Forestry (DAFF) issued Industry Advice Notice 212-2026 on 22 December 2026. It updates accepted ballast-water management system (BWMS) lists used in the Maritime and Aircraft Reporting System (MARS) and the offline Ballast Water Report. The changes align the list with systems that have received type-approval certification under International Maritime Organization requirements. Several systems have been renamed, new systems added and some entries consolidated or removed.",
        "The notice affects shipping agents and operators of commercial maritime conveyances required to submit pre-arrival information, as well as non-commercial vessel owners and agents. Operators should use the exact BWMS name shown on the type-approval certificate when completing the Ballast Water Report. Vessels with a system approved under the BWMS Code (MEPC.300(72)) must carry a copy of the type-approval certificate on board. DAFF also updated offline forms and reference lists for shipping agents, Australian and international ports and countries."
      ]
    },
    {
      id: "australia-24-7-contact-requirement",
      heading: "Separate 24/7 contact-information requirement: deadline 15 March 2027",
      paragraphs: [
        "DAFF Notice 210-2026, dated 21 December 2026, explains a change to the prescribed contact information required under section 47 of the Biosecurity Act 2015 and Regulation 6 of the Biosecurity (Human Health) Regulations 2026. It applies to international aircraft operators, non-commercial vessel operators, cruise vessel operators and shipping agents representing international commercial and non-commercial vessels arriving in or departing from Australian territory.",
        "The required details are the operator's name and phone number, its business address (where it has an Australian business address), and the nominated individual's job title and contact details. The nominated person does not have to be the same individual physically available around the clock; the contact details must enable the department to reach the person performing that role at any time. Operators must email the details to Humanbiosecurity@health.gov.au by 15 March 2027, use the subject line 'international operator 24/7 contact', and keep the information current."
      ]
    },
    {
      id: "australia-vessel-operator-checklist",
      heading: "Practical checks for vessel masters and shipping agents",
      paragraphs: [
        "Download the current MARS Pre-Arrival Report and Ballast Water Report forms rather than reusing saved copies. Confirm that the selected BWMS name matches the type-approval certificate and that the relevant certificate is available on board. Check port, country and agency entries before submitting offline data into MARS. Keep the Biosecurity Status Document and current contact details available to the operations team.",
        "Separately, identify the nominated role for 24/7 human-biosecurity contact, confirm that the listed phone and contact route are monitored, and submit the required information before 15 March 2027. These are separate notices with different compliance actions: the BWMS changes affect vessel reporting data, while the contact notice concerns human-biosecurity communication. GTI can help shipping and import teams review documentation readiness; confirm vessel-specific directions with DAFF and the relevant Australian authorities."
      ]
    }
  ],
  faqs: [
    {
      question: "What changed in DAFF Notice 212-2026?",
      answer: "DAFF updated accepted ballast-water management system names, added and consolidated entries, and refreshed MARS offline forms and reference lists for ports, countries and shipping agents."
    },
    {
      question: "When must the updated 24/7 contact information be provided?",
      answer: "DAFF Notice 210-2026 sets 15 March 2027 as the deadline for the prescribed contact details."
    },
    {
      question: "Does one named individual have to be personally available 24 hours a day?",
      answer: "No. The nominated role must be reasonably contactable at any time; the same person does not have to be available 24/7."
    },
    {
      question: "Where should the 24/7 contact details be sent?",
      answer: "Email the required details to Humanbiosecurity@health.gov.au with the subject line 'international operator 24/7 contact'."
    }
  ],
  sources: [
    { label: "DAFF — Industry Advice Notice 212-2026, 22 December 2026", url: "https://www.agriculture.gov.au/biosecurity-trade/import/industry-advice/2026/212-2026" },
    { label: "DAFF — Industry Advice Notice 210-2026, 21 December 2026", url: "https://www.agriculture.gov.au/biosecurity-trade/import/industry-advice/2026/210-2026" },
    { label: "DAFF — MARS User Guide for International Vessels", url: "https://www.agriculture.gov.au/sites/default/files/documents/mars-user-guide.pdf" },
    { label: "Related GTI Insight — 2027 Flighted Spongy Moth vessel surveillance", url: "https://www.globaltradeintell.com/insights/australia-flighted-spongy-moth-vessel-surveillance-2027" },
    { label: "GTI Services — International trade and compliance advisory", url: "https://www.globaltradeintell.com/services" }
  ]
},
{
  slug: "australia-first-point-entry-biosecurity-training-deadline-2026",
  title: "Australia's First-Point-of-Entry Biosecurity Training Deadline Is 31 December 2026",
  excerpt: "DAFF reminds Australian seaport and airport operators that workers interacting with international arrivals must complete the relevant biosecurity awareness training by 31 December 2026. Learnhub registration processing is affected by the year-end shutdown.",
  category: "Compliance",
  date: "Dec 28, 2026",
  dateISO: "2026-12-28",
  dateModifiedISO: "2026-12-28",
  autoPublished: true,
  image: supplyChainImg,
  imageAvif: supplyChainAvif,
  imageWebp: supplyChainWebp,
  imageAlt: "Australian seaport first point of entry and biosecurity compliance operations",
  seoTitle: "Australia FPOE Biosecurity Training Deadline 31 Dec 2026",
  seoDescription: "DAFF Notice 211-2026 reminds Australian first-point-of-entry operators to complete biosecurity awareness training by 31 December 2026, with year-end registration delays.",
  searchKeywords: [
    "Australia first point of entry biosecurity training deadline",
    "DAFF Notice 211-2026 FPOE training",
    "Australian seaport airport biosecurity awareness training",
    "FPOE Learnhub registration December 2026",
    "Australia port operator biosecurity compliance"
  ],
  byline: "Global Trade Intell Research Desk",
  readTime: "5 min",
  content: [],
  sections: [
    {
      id: "australia-fpoe-training-deadline",
      heading: "DAFF reiterates the 31 December 2026 training deadline",
      paragraphs: [
        "The Australian Department of Agriculture, Fisheries and Forestry (DAFF) issued Industry Advice Notice 211-2026 on 22 December 2026 to remind first points of entry (FPOE) operators about biosecurity awareness training for 2027. The notice applies to port and airport authorities, military bases, fixed-base operators, wharf and terminal operators, and marina operators that facilitate international arrivals.",
        "DAFF says its online FPOE biosecurity awareness packages for seaports and landing places were updated on 5 January 2026. Workers, including employees, contractors and other individuals who may interact with international vessels, aircraft or goods, must complete the training relevant to their workplace. Staff working at both a seaport and an airport may need to complete both packages. Workers who do not interact with international arrivals would not normally be required to complete the training."
      ]
    },
    {
      id: "australia-fpoe-registration-pause",
      heading: "Year-end registration processing pause and operator responsibility",
      paragraphs: [
        "The notice states that workers must complete the applicable training by 31 December 2026 to maintain compliance with FPOE biosecurity risk-management requirements. Port or airport operators unable to meet the deadline must notify DAFF as soon as practicable at biosecurityfirstpoints@aff.gov.au to establish an appropriate action plan. The notice also warns that Learnhub registrations may not be processed between close of business on 24 December 2026 and Monday 4 January 2027 because of the department's year-end shutdown.",
        "Workers register through DAFF's Learnhub platform, provide their role and work-location details, complete the applicable package and retain their completion certificate. DAFF says training is provided at no cost to learners or FPOE operators. Learnhub access expires after 60 days of inactivity, so operators should retain records and ensure new starters receive the required training."
      ]
    },
    {
      id: "australia-fpoe-operator-actions",
      heading: "What seaport and airport operators should do immediately",
      paragraphs: [
        "Identify every work role that may interact with international arrivals, goods or conveyances. Map personnel to the seaport or airport package, check completion status and retain certificates. Where registration or completion is delayed because of the shutdown, document the affected workers and contact DAFF promptly to establish the appropriate action plan rather than assuming that the deadline has automatically been extended.",
        "Integrate the training into workplace induction and contractor onboarding. The operator remains responsible for ensuring that relevant personnel understand and comply with biosecurity procedures. FPOE determinations are legislative instruments under the Biosecurity Act 2015; the training requirement forms part of the operational framework and does not replace other import conditions, approved-arrangement obligations or vessel/aircraft directions. GTI can help trade and logistics teams review destination-market documentation and operational readiness, while FPOE operators should confirm their training and site-specific obligations directly with DAFF."
      ]
    }
  ],
  faqs: [
    {
      question: "Who must complete Australia's FPOE biosecurity awareness training?",
      answer: "Workers who may interact with international vessels, aircraft or goods at first-point-of-entry seaports and airports must complete the training applicable to their workplace."
    },
    {
      question: "What is the deadline?",
      answer: "DAFF Notice 211-2026 reiterates 31 December 2026 as the completion deadline."
    },
    {
      question: "What if a worker cannot register during the year-end shutdown?",
      answer: "DAFF says Learnhub registrations may not be processed from close of business on 24 December 2026 to 4 January 2027. Operators unable to meet the deadline should notify DAFF as soon as practicable to establish an action plan."
    },
    {
      question: "Is the training paid?",
      answer: "DAFF states that the FPOE awareness training is provided at no cost to learners or first points of entry operators."
    }
  ],
  sources: [
    { label: "DAFF — Industry Advice Notice 211-2026, 22 December 2026", url: "https://www.agriculture.gov.au/biosecurity-trade/import/industry-advice/2026/211-2026" },
    { label: "DAFF — First points of entry: information for Australian seaport and airport operators", url: "https://www.agriculture.gov.au/biosecurity-trade/aircraft-vessels-military/vessels/first-point-entry-and-non-first-point-entry/fpoe-seaport-airport-operators" },
    { label: "DAFF — FPOE Biosecurity Awareness Training registration", url: "https://learnhub.agriculture.gov.au/register?tenancyId=87" },
    { label: "Related GTI Insight — Australia MARS vessel reporting and 24/7 contact updates", url: "https://www.globaltradeintell.com/insights/australia-mars-vessel-reporting-bwms-24-7-contact-requirements-2027" },
    { label: "Related GTI Insight — Australia 2027 Flighted Spongy Moth vessel surveillance", url: "https://www.globaltradeintell.com/insights/australia-flighted-spongy-moth-vessel-surveillance-2027" },
    { label: "GTI Services — International trade and compliance advisory", url: "https://www.globaltradeintell.com/services" }
  ]
},

];
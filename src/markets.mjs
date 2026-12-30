// Trade facts last checked: see factsChecked in site.config.json.
// status: force = usable now, signed = agreed but not usable yet, none = no agreement in force
export const destinations = [
 {id:'UK',name:'United Kingdom',status:'force',pact:'India–UK CETA',since:'15 July 2026',rule:'uk',page:'united-kingdom',line:'Zero UK duty is open to about 99% of Indian exports, if the goods meet the origin rules.'},
 {id:'EU',name:'European Union',status:'signed',pact:'India–EU Free Trade Agreement',since:'signed 16 December 2026',rule:'eu',page:'european-union',line:'Signed, but not in force. Normal EU duty still applies today.'},
 {id:'CH',name:'Switzerland and Norway',status:'force',pact:'India–EFTA TEPA',since:'1 October 2025',rule:'',page:'',line:'Preferential duty is available for goods that meet the origin rules.'},
 {id:'US',name:'United States',status:'signed',pact:'India–US interim trade agreement',since:'announced 14 December 2026',rule:'us',page:'united-states',line:'Not in force. Most Indian goods pay normal US duty plus an extra 10%. Confirm with your customs broker.'},
 {id:'CA',name:'Canada',status:'signed',pact:'India–Canada CEPA',since:'talks concluded December 2026',rule:'ca',page:'canada',line:'Not signed yet. Normal Canadian duty applies today.'},
 {id:'AE',name:'United Arab Emirates',status:'force',pact:'India–UAE CEPA',since:'1 May 2022',rule:'gulf',page:'uae-gulf',line:'Preferential duty is available with a CEPA certificate of origin.'},
 {id:'OM',name:'Oman',status:'force',pact:'India–Oman CEPA',since:'1 June 2026',rule:'gulf',page:'uae-gulf',line:'Preferential duty is available for goods that meet the origin rules.'},
 {id:'AU',name:'Australia',status:'force',pact:'India–Australia ECTA',since:'29 December 2022',rule:'anz',page:'australia-new-zealand',line:'Preferential duty is available with an ECTA certificate of origin.'},
 {id:'NZ',name:'New Zealand',status:'force',pact:'India–New Zealand FTA',since:'20 October 2026',rule:'anz',page:'australia-new-zealand',line:'Preferential duty is available for goods that meet the origin rules.'},
 {id:'JP',name:'Japan',status:'force',pact:'India–Japan CEPA',since:'1 August 2011',rule:'',page:'',line:'Preferential duty is available with a CEPA certificate of origin.'}
];

export const agreements = [
 ['United Kingdom','CETA','15 July 2026','force'],['New Zealand','FTA','20 October 2026','force'],['Oman','CEPA','1 June 2026','force'],
 ['Switzerland, Norway, Iceland, Liechtenstein','EFTA TEPA','1 October 2025','force'],['Australia','ECTA','29 December 2022','force'],['United Arab Emirates','CEPA','1 May 2022','force'],
 ['Mauritius','CECPA','1 April 2021','force'],['Japan','CEPA','1 August 2011','force'],['Malaysia','CECA','1 July 2011','force'],['South Korea','CEPA','1 January 2010','force'],
 ['ASEAN members','AIFTA (goods)','From 1 January 2010, by country','force'],['South Asia','SAFTA','1 January 2006','force'],['Singapore','CECA','1 August 2005','force'],['Thailand','Early harvest scheme','1 September 2004','force'],['Sri Lanka','ISFTA','1 March 2000','force'],
 ['Chile','Limited preferential agreement','2007','force'],['Brazil, Argentina, Uruguay, Paraguay','MERCOSUR limited preferential agreement','2009','force'],
 ['European Union','FTA','Signed 16 December 2026','signed'],['United States','Interim agreement','Concluded in substance 14 December 2026','signed'],['Canada','CEPA','Talks concluded December 2026','signed']
];

export const sources = [
 ['Ministry of Commerce: exports to FTA partners and implementation dates','https://www.pib.gov.in/PressReleasePage.aspx?PRID=2290437'],
 ['Ministry of Commerce: India–UK CETA enters into force','https://pib.gov.in/PressReleasePage.aspx?PRID=2284947'],
 ['GOV.UK: CETA chapter 3, rules of origin','https://www.gov.uk/government/publications/uk-india-ceta-chapter-3-rules-of-origin'],
 ['European Commission: Access2Markets','https://trade.ec.europa.eu/access-to-markets/en/home'],
 ['Business Standard: trade deals finalised in 2026','https://www.business-standard.com/economy/news/govt-eyes-85-trn-preferential-market-access-as-trade-pacts-loom-in-2027-126122800249_1.html'],
 ['FTA Marketplace: status of India’s agreements','https://www.ftamarketplace.com/resources/fta-guide']
];

export const markets = [
{slug:'united-kingdom',dest:['UK'],name:'United Kingdom',title:'Import from India to the UK: Zero Duty Under CETA Explained',
 desc:'How UK importers buy from India under the India–UK trade agreement: who qualifies for zero duty, proof of origin, UK product rules and the order process.',
 lead:'The India–UK trade agreement has been in force since 15 July 2026. It opens zero duty to about 99% of India’s exports, but only when the goods qualify and you claim it on the import declaration.',
 claim:['Find the ten-digit UK commodity code for your product.','Check its product-specific origin rule. Textile rules are strict, and imported yarn or cloth can break them.','Choose the proof: an origin declaration, a certificate of origin or importer’s knowledge.','Claim the preference on the import declaration and keep the evidence.'],
 needs:[['EORI number','You need a GB EORI to import into Great Britain.'],['Import VAT','VAT is still due when duty is zero. VAT-registered importers can usually use postponed accounting.'],['Safety and chemicals','UK REACH, product safety and labelling rules apply to most consumer goods.'],['Food and plants','Pre-notify controlled food on IPAFFS and check for extra controls on Indian products.']],
 watch:'Milled rice and some other farm goods sit outside the zero-duty offer. Check before you price.',
 best:['synthetic-fabrics','garments-ethnic-wear','home-textiles','lab-grown-diamonds-jewellery','frozen-shrimp-seafood','brass-engineering-components'],
 faq:[['Is everything from India duty-free in the UK now?','No. About 99% of Indian exports are covered, but each shipment must meet the origin rule for its code, and the importer must claim the preference.'],['Does zero duty also remove VAT?','No. Import VAT is separate and still applies.']]},
{slug:'european-union',dest:['EU'],name:'European Union',title:'Import from India to the EU: FTA Status, REACH, GPSR and CBAM',
 desc:'What EU importers should know about buying from India: FTA signed but not in force, normal duty today, REACH, GPSR, CBAM and deforestation rules.',
 lead:'India and the EU signed their free trade agreement on 16 December 2026. It is not in force yet, so budget with today’s duty and treat the zero-duty rate as a future saving.',
 claim:['Look up the product in TARIC for current duty, trade-remedy duty and restrictions.','Quote two landed costs: today’s duty, and the rate expected after entry into force.','Collect origin evidence from the mill now, so that you can claim from the first day.','Follow the Council and Parliament steps. Entry into force is expected in 2027.'],
 needs:[['Responsible person','Consumer products need a named economic operator based in the EU under product safety rules.'],['REACH','Restricted substances apply to textiles, jewellery and chemicals. Substances above one tonne a year need registration.'],['CBAM','Since 1 January 2026, importers of covered iron, steel, aluminium and other goods must account for embedded emissions.'],['Deforestation regulation','Applies to larger companies from 30 December 2026, and to micro and small ones from 30 June 2027, for listed goods such as wood and rubber.']],
 watch:'The EU charges anti-dumping duty on Indian ceramic tiles, set by producer. Rice is outside the new tariff offer.',
 best:['synthetic-fabrics','home-textiles','garments-ethnic-wear','dyes-pigments-chemicals','spices','lab-grown-diamonds-jewellery'],
 faq:[['When will EU duty on Indian textiles fall to zero?','When the agreement enters into force, which is expected in 2027. EU textile duty of up to 12% is due to go. Until then the normal rate applies.'],['Do I need CBAM reports for brass parts?','CBAM lists iron, steel, aluminium and certain other goods. Brass is a copper alloy and is not on that list, but steel fasteners and fittings are.']]},
{slug:'united-states',dest:['US'],name:'United States',title:'Import from India to the USA: Tariffs, FDA, CPSC and Customs',
 desc:'What US importers pay on Indian goods today, what the December 2026 trade deal may change, and the FDA, CPSC and labelling rules that decide clearance.',
 lead:'Most Indian goods currently pay the normal US duty plus an extra 10%. An interim trade agreement was announced on 14 December 2026, but its final terms are not published and it is not in force.',
 claim:['Classify the product to ten digits in the US tariff schedule.','Add the layers: normal duty, the extra Section 301 duty, any Section 232 duty on metals, and trade-remedy duty.','Ask your broker for the rate on the date of entry, not the date of order.','Put a tariff-change clause in the contract that says who pays if the rate moves.'],
 needs:[['Importer of record and bond','A US importer, or a foreign importer with a resident agent, needs a customs bond for formal entries.'],['Food','FDA facility registration, prior notice and a Foreign Supplier Verification Program.'],['Consumer goods','CPSC certificates, flammability rules for clothing and tracking labels for children’s products.'],['Small parcels','The 800-dollar duty-free exemption is suspended, so samples and small orders can owe duty.']],
 watch:'Indian media report a 17% rate under the coming deal, with more than 1,850 product categories exempt from extra duty. Treat both as unconfirmed until the text is published.',
 best:['garments-ethnic-wear','home-textiles','spices','basmati-non-basmati-rice','brass-engineering-components','lab-grown-diamonds-jewellery'],
 faq:[['Does the US have a free trade agreement with India?','No agreement is in force. An interim deal was substantially concluded in December 2026 and still has to be signed.'],['Can the supplier pay US duty for me?','It can be arranged under DDP terms, but the importer of record stays responsible to US Customs. Most buyers do better on FOB or CIF with their own broker.']]},
{slug:'uae-gulf',dest:['AE','OM'],name:'UAE, Oman and the Gulf',title:'Import from India to the UAE, Oman and Saudi Arabia',
 desc:'Buying from India in the Gulf: UAE CEPA and Oman CEPA preferences, certificates of origin, SABER, food registration, Arabic labels and re-export.',
 lead:'The Gulf is a short sea leg from Gujarat. The UAE and Oman both have trade agreements in force with India. A wider agreement with the Gulf Cooperation Council is still being negotiated.',
 claim:['Confirm the eight-digit code and the preferential rate with your clearing agent.','Ask for the correct certificate: CEPA for the UAE or CEPA for Oman.','Keep the goods under customs control if they transit another country.','Submit the certificate with the import declaration.'],
 needs:[['Food registration','Dubai and other emirates require food items and labels to be registered before retail sale.'],['Arabic labels','Needed for most retail food and many consumer goods.'],['Saudi conformity','Regulated goods need certificates through the SABER platform.'],['Free zones','Goods can be stored or re-exported without duty, but duty applies when they enter the mainland.']],
 watch:'Saudi Arabia, Qatar, Kuwait and Bahrain have no bilateral trade agreement with India in force. Normal Gulf duty applies there.',
 best:['basmati-non-basmati-rice','spices','ceramic-tiles-sanitaryware','garments-ethnic-wear','lab-grown-diamonds-jewellery','frozen-shrimp-seafood'],
 faq:[['Can I bring goods to Jebel Ali and re-export to Africa?','Yes. Many traders do. Check origin documents first, because repacking or processing in the free zone can affect a later preference claim.'],['Is halal certification needed?','It is needed for meat and for products with animal ingredients. For rice, whole spices and textiles it is normally not required.']]},
{slug:'australia-new-zealand',dest:['AU','NZ'],name:'Australia and New Zealand',title:'Import from India to Australia and New Zealand: ECTA and FTA Guide',
 desc:'Import from India to Australia under ECTA and to New Zealand under the FTA in force since October 2026. Origin proof, biosecurity and labelling rules.',
 lead:'Both countries now have trade agreements in force with India: Australia since December 2022 and New Zealand since 20 October 2026. Biosecurity, not duty, is the usual cause of delay.',
 claim:['Check the preferential rate and origin rule for your code.','Ask for the agreement’s own certificate of origin, issued through India’s online platform.','Ship directly, or keep proof that goods stayed under customs control in transit.','Give the certificate to your broker before arrival.'],
 needs:[['Biosecurity','Check BICON for Australia, or the import health standards for New Zealand, before ordering food, wood, seed or natural fibre.'],['Packing','Wood packing must meet ISPM 15. Straw and used cartons are refused.'],['Chemicals','Australian importers of industrial chemicals register with AICIS.'],['Consumer safety','Mandatory standards cover children’s nightwear, toys and some household goods.']],
 watch:'Raw prawns face strict disease controls in Australia. Confirm the exact product form first.',
 best:['garments-ethnic-wear','home-textiles','basmati-non-basmati-rice','lab-grown-diamonds-jewellery','handicrafts-home-decor','ceramic-tiles-sanitaryware'],
 faq:[['Is GST still payable in Australia?','Yes. A trade agreement can remove customs duty, not GST.'],['Can handmade wooden goods enter Australia?','Usually, if they are free of bark and insects and any required treatment has been done and certified.']]},
{slug:'canada',dest:['CA'],name:'Canada',title:'Import from India to Canada: CEPA Status, CBSA and CFIA Rules',
 desc:'Importing from India to Canada: CEPA talks concluded in December 2026 but not in force, current duty, CARM registration, food licences and bilingual labels.',
 lead:'India and Canada concluded talks on a trade agreement in December 2026. It still has to be signed and approved, so normal Canadian duty applies for now.',
 claim:['Classify the goods in the Canadian Customs Tariff.','Use the most-favoured-nation rate for current costings.','Keep mill and origin records, so that you are ready when the agreement starts.','Review long contracts once the start date is announced.'],
 needs:[['CARM registration','Importers register with the border agency’s CARM portal and post their own security.'],['Food licence','Most commercial food importers need a Safe Food for Canadians licence.'],['Bilingual labels','Consumer goods generally need English and French.'],['Quebec','Extra French-language rules apply to products and packaging.']],
 watch:'Do not price a 2027 season on the new agreement until its start date is published.',
 best:['spices','basmati-non-basmati-rice','garments-ethnic-wear','home-textiles','handicrafts-home-decor','castor-oil-sesame-groundnut-psyllium'],
 faq:[['Can I get lower Canadian duty on Indian goods today?','Not through the new agreement, which is not in force. Some products already have a zero normal rate, so check your code.'],['Who is responsible for French labels?','The Canadian importer. We print the text you approve, and suggest a check by a Canadian label specialist.']]}
];

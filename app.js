/*
 * Commander AI Demo — Order Approval prototype
 * Static, client-side only. No backend, no real API calls.
 *
 * MOCK_DATA below is an exact copy of mock-data.json. It is duplicated here
 * because browsers block fetch() of local files when a page is opened
 * directly via file:// (no "Access-Control-Allow-Origin" on local files).
 * loadCases() tries mock-data.json first (works when the folder is served
 * over http/https) and silently falls back to this embedded copy, so the
 * prototype always works — including a plain double-click on index.html.
 */

const MOCK_DATA = {
  "cases": [
    { "id": "CMD-2026-0142", "status": "awaiting_approval", "recommendation": "green", "autoRejected": false, "dateReceived": "2026-08-14T09:12:00",
      "customer": { "name": "Alfa Logistics s.r.o.", "segment": "Právnická osoba", "identifierLabel": "IČO", "identifierValue": "50123456", "dic": "2120123456", "icDph": "SK2120123456", "address": "Priemyselná 12, 821 09 Bratislava, Slovensko", "contactName": "Michal Bartoš", "email": "m.bartos@alfalogistics.sk", "phone": "+421 905 123 456", "billingEmail": "faktury@alfalogistics.sk" },
      "salesperson": { "name": "Zuzana Kováčová", "email": "z.kovacova@commander.sk" },
      "orderItems": [ { "name": "GPS jednotka CMD-200", "unitPriceExVat": 89.0, "unitPriceIncVat": 106.8, "qty": 2 }, { "name": "Montáž GPS jednotky", "unitPriceExVat": 25.0, "unitPriceIncVat": 30.0, "qty": 2 } ],
      "monthlySubscriptions": [ { "name": "Paušál Standard", "unitPriceExVat": 9.9, "unitPriceIncVat": 11.88, "qty": 2 } ],
      "vehicles": [
        { "orderData": { "type": "Nákladné vozidlo", "make": "Iveco", "model": "Daily", "plate": "BA123XY", "vin": "ZCFC1234500123456", "year": 2021, "fuel": "Nafta", "tankVolume1": 100, "tankVolume2": null, "batteryCapacity": null }, "tpData": { "plate": "BA123XY", "owner": "Alfa Logistics s.r.o.", "ownerId": "50123456", "type": "Nákladné vozidlo", "make": "Iveco", "model": "Daily", "vin": "ZCFC1234500123456", "fuel": "Nafta", "tankVolume": 100, "power": "107 kW", "color": "Biela", "consumption": "9.5 l/100km" }, "mismatchFields": [] },
        { "orderData": { "type": "Nákladné vozidlo", "make": "Renault", "model": "Master", "plate": "BA124XY", "vin": "VF1MA000123456789", "year": 2022, "fuel": "Nafta", "tankVolume1": 105, "tankVolume2": null, "batteryCapacity": null }, "tpData": { "plate": "BA124XY", "owner": "Alfa Logistics s.r.o.", "ownerId": "50123456", "type": "Nákladné vozidlo", "make": "Renault", "model": "Master", "vin": "VF1MA000123456789", "fuel": "Nafta", "tankVolume": 105, "power": "110 kW", "color": "Šedá", "consumption": "9.8 l/100km" }, "mismatchFields": [] }
      ],
      "checks": [
        { "key": "plate_match", "label": "Zhoda EČV (Objednávka vs. TP)", "result": "match", "reasoning": "EČV na objednávke sa zhoduje s EČV na technickom preukaze pre obe vozidlá." },
        { "key": "owner_match", "label": "Zhoda odberateľa a vlastníka vozidla", "result": "match", "reasoning": "Alfa Logistics s.r.o. je zhodná s vlastníkom uvedeným na technickom preukaze." },
        { "key": "ico_match", "label": "Zhoda IČO", "result": "match", "reasoning": "IČO na objednávke (50123456) sa zhoduje s IČO na technickom preukaze." },
        { "key": "signature", "label": "Podpis a pečiatka objednávky", "result": "match", "reasoning": "Objednávka je podpísaná a opečiatkovaná, názov na pečiatke zodpovedá názvu firmy." },
        { "key": "erp_existence", "label": "Existencia zákazníka v ABRA", "result": "match", "reasoning": "Zákazník bol nájdený v ABRA, ID zákazníka: A-88213." },
        { "key": "finstat", "label": "Kontrola likvidity (Finstat)", "result": "match", "reasoning": "Finstat neeviduje žiadny záväzok po splatnosti pre daný subjekt." },
        { "key": "erp_debt", "label": "Kontrola dlhu voči Commander Services (ABRA)", "result": "match", "reasoning": "Žiadny evidovaný dlh voči Commander Services." },
        { "key": "advance_invoice", "label": "Nezaplatená zálohová faktúra", "result": "match", "reasoning": "Zákazník nemá žiadnu nezaplatenú zálohovú faktúru." }
      ],
      "aiRecommendation": { "color": "green", "summary": "Všetky kontroly prebehli úspešne. Objednávka je pripravená na schválenie." },
      "decision": null,
      "timeline": [
        { "event": "E-mail s objednávkou prijatý na objednavky@commander.sk", "actor": "Systém", "timestamp": "2026-08-14T09:12:00" },
        { "event": "E-mail presunutý do priečinka „Na schválenie“", "actor": "Systém", "timestamp": "2026-08-14T09:12:05" },
        { "event": "Extrakcia údajov z objednávky a technického preukazu dokončená", "actor": "AI Automatizačný systém", "timestamp": "2026-08-14T09:13:10" },
        { "event": "Automatizované kontroly dokončené, odporúčanie: zelené", "actor": "AI Automatizačný systém", "timestamp": "2026-08-14T09:13:42" },
        { "event": "Prípad odoslaný na schválenie BackOffice, e-mail presunutý do „Čaká Na Schválenie“", "actor": "Systém", "timestamp": "2026-08-14T09:13:45" }
      ]
    },
    { "id": "CMD-2026-0143", "status": "awaiting_approval", "recommendation": "green", "autoRejected": false, "dateReceived": "2026-08-15T11:05:00",
      "customer": { "name": "Peter Horváth", "segment": "Fyzická osoba – podnikateľ", "identifierLabel": "Rodné číslo", "identifierValue": "800115/1234", "dic": null, "icDph": null, "address": "Hlavná 45, 040 01 Košice, Slovensko", "contactName": "Peter Horváth", "email": "peter.horvath@email.sk", "phone": "+421 908 222 333", "billingEmail": "peter.horvath@email.sk" },
      "salesperson": { "name": "Roman Petrík", "email": "r.petrik@commander.sk" },
      "orderItems": [ { "name": "GPS jednotka CMD-100", "unitPriceExVat": 69.0, "unitPriceIncVat": 82.8, "qty": 1 }, { "name": "Montáž GPS jednotky", "unitPriceExVat": 25.0, "unitPriceIncVat": 30.0, "qty": 1 } ],
      "monthlySubscriptions": [ { "name": "Paušál Standard", "unitPriceExVat": 9.9, "unitPriceIncVat": 11.88, "qty": 1 } ],
      "vehicles": [
        { "orderData": { "type": "Osobné vozidlo", "make": "Škoda", "model": "Octavia", "plate": "KE555PH", "vin": "TMBJJ7NE5H0123456", "year": 2020, "fuel": "Benzín", "tankVolume1": 50, "tankVolume2": null, "batteryCapacity": null }, "tpData": { "plate": "KE555PH", "owner": "Peter Horváth", "ownerId": "800115/1234", "type": "Osobné vozidlo", "make": "Škoda", "model": "Octavia", "vin": "TMBJJ7NE5H0123456", "fuel": "Benzín", "tankVolume": 50, "power": "110 kW", "color": "Modrá", "consumption": "6.2 l/100km" }, "mismatchFields": [] }
      ],
      "checks": [
        { "key": "plate_match", "label": "Zhoda EČV (Objednávka vs. TP)", "result": "match", "reasoning": "EČV na objednávke sa zhoduje s EČV na technickom preukaze." },
        { "key": "owner_match", "label": "Zhoda odberateľa a vlastníka vozidla", "result": "match", "reasoning": "Peter Horváth je zhodný s vlastníkom uvedeným na technickom preukaze." },
        { "key": "ico_match", "label": "Zhoda identifikátora (rodné číslo)", "result": "match", "reasoning": "Rodné číslo na objednávke sa zhoduje s rodným číslom na technickom preukaze." },
        { "key": "signature", "label": "Podpis a pečiatka objednávky", "result": "match", "reasoning": "Objednávka je podpísaná. Pečiatka sa nevyžaduje pre fyzickú osobu." },
        { "key": "erp_existence", "label": "Existencia zákazníka v ABRA", "result": "match", "reasoning": "Zákazník bol nájdený v ABRA, ID zákazníka: A-90344." },
        { "key": "finstat", "label": "Kontrola likvidity (Finstat)", "result": "not_applicable", "reasoning": "Kontrola Finstat sa neaplikuje na fyzické osoby." },
        { "key": "erp_debt", "label": "Kontrola dlhu voči Commander Services (ABRA)", "result": "match", "reasoning": "Žiadny evidovaný dlh voči Commander Services." },
        { "key": "advance_invoice", "label": "Nezaplatená zálohová faktúra", "result": "match", "reasoning": "Zákazník nemá žiadnu nezaplatenú zálohovú faktúru." }
      ],
      "aiRecommendation": { "color": "green", "summary": "Všetky relevantné kontroly prebehli úspešne. Objednávka je pripravená na schválenie." },
      "decision": null,
      "timeline": [
        { "event": "E-mail s objednávkou prijatý na objednavky@commander.sk", "actor": "Systém", "timestamp": "2026-08-15T11:05:00" },
        { "event": "E-mail presunutý do priečinka „Na schválenie“", "actor": "Systém", "timestamp": "2026-08-15T11:05:04" },
        { "event": "Extrakcia údajov z objednávky a technického preukazu dokončená", "actor": "AI Automatizačný systém", "timestamp": "2026-08-15T11:06:20" },
        { "event": "Automatizované kontroly dokončené, odporúčanie: zelené", "actor": "AI Automatizačný systém", "timestamp": "2026-08-15T11:06:48" },
        { "event": "Prípad odoslaný na schválenie BackOffice, e-mail presunutý do „Čaká Na Schválenie“", "actor": "Systém", "timestamp": "2026-08-15T11:06:50" }
      ]
    },
    { "id": "CMD-2026-0144", "status": "rejected", "recommendation": "red", "autoRejected": true, "dateReceived": "2026-08-13T08:40:00",
      "customer": { "name": "Beta Trans s.r.o.", "segment": "Právnická osoba", "identifierLabel": "IČO", "identifierValue": "47812345", "dic": "2023812345", "icDph": "SK2023812345", "address": "Priemyselná zóna 5, 010 01 Žilina, Slovensko", "contactName": "Ivana Sokolová", "email": "i.sokolova@betatrans.sk", "phone": "+421 911 444 555", "billingEmail": "uctaren@betatrans.sk" },
      "salesperson": { "name": "Zuzana Kováčová", "email": "z.kovacova@commander.sk" },
      "orderItems": [ { "name": "GPS jednotka CMD-300 (ťahač)", "unitPriceExVat": 129.0, "unitPriceIncVat": 154.8, "qty": 2 }, { "name": "Montáž GPS jednotky", "unitPriceExVat": 35.0, "unitPriceIncVat": 42.0, "qty": 2 } ],
      "monthlySubscriptions": [ { "name": "Paušál Premium", "unitPriceExVat": 14.9, "unitPriceIncVat": 17.88, "qty": 2 } ],
      "vehicles": [
        { "orderData": { "type": "Ťahač", "make": "MAN", "model": "TGX", "plate": "ZA111BT", "vin": "WMA06XZZ8LP123456", "year": 2019, "fuel": "Nafta", "tankVolume1": 400, "tankVolume2": 200, "batteryCapacity": null }, "tpData": { "plate": "ZA111BT", "owner": "Beta Trans s.r.o.", "ownerId": "47812345", "type": "Ťahač", "make": "MAN", "model": "TGX", "vin": "WMA06XZZ8LP123456", "fuel": "Nafta", "tankVolume": 400, "power": "338 kW", "color": "Biela", "consumption": "28.5 l/100km" }, "mismatchFields": [] },
        { "orderData": { "type": "Ťahač", "make": "MAN", "model": "TGX", "plate": "ZA222BT", "vin": "WMA06XZZ8LP654321", "year": 2020, "fuel": "Nafta", "tankVolume1": 400, "tankVolume2": 200, "batteryCapacity": null }, "tpData": { "plate": "ZA292BT", "owner": "Beta Trans s.r.o.", "ownerId": "47812345", "type": "Ťahač", "make": "MAN", "model": "TGX", "vin": "WMA06XZZ8LP654321", "fuel": "Nafta", "tankVolume": 400, "power": "338 kW", "color": "Biela", "consumption": "28.5 l/100km" }, "mismatchFields": ["plate"] }
      ],
      "checks": [
        { "key": "plate_match", "label": "Zhoda EČV (Objednávka vs. TP)", "result": "mismatch", "reasoning": "Vozidlo č. 2: EČV na objednávke (ZA222BT) sa nezhoduje s EČV na technickom preukaze (ZA292BT)." },
        { "key": "owner_match", "label": "Zhoda odberateľa a vlastníka vozidla", "result": "match", "reasoning": "Beta Trans s.r.o. je zhodná s vlastníkom uvedeným na oboch technických preukazoch." },
        { "key": "ico_match", "label": "Zhoda IČO", "result": "match", "reasoning": "IČO na objednávke (47812345) sa zhoduje s IČO na technických preukazoch." },
        { "key": "signature", "label": "Podpis a pečiatka objednávky", "result": "match", "reasoning": "Objednávka je podpísaná a opečiatkovaná, názov na pečiatke zodpovedá názvu firmy." },
        { "key": "erp_existence", "label": "Existencia zákazníka v ABRA", "result": "match", "reasoning": "Zákazník bol nájdený v ABRA, ID zákazníka: A-77120." },
        { "key": "finstat", "label": "Kontrola likvidity (Finstat)", "result": "match", "reasoning": "Finstat neeviduje žiadny záväzok po splatnosti pre daný subjekt." },
        { "key": "erp_debt", "label": "Kontrola dlhu voči Commander Services (ABRA)", "result": "match", "reasoning": "Žiadny evidovaný dlh voči Commander Services." },
        { "key": "advance_invoice", "label": "Nezaplatená zálohová faktúra", "result": "match", "reasoning": "Zákazník nemá žiadnu nezaplatenú zálohovú faktúru." }
      ],
      "aiRecommendation": { "color": "red", "summary": "Nesúlad v evidenčnom čísle vozidla medzi objednávkou a technickým preukazom (vozidlo č. 2). Prípad bol automaticky zamietnutý a postúpený zodpovednému obchodníkovi na overenie." },
      "decision": { "status": "rejected", "decidedBy": "AI Automatizačný systém", "role": "Automatizácia (bez zásahu človeka)", "note": "Automaticky zamietnuté z dôvodu nesúladu EČV. E-mail s popisom nesúladu odoslaný zodpovednému obchodníkovi na overenie a opravu údajov.", "timestamp": "2026-08-13T08:42:15" },
      "timeline": [
        { "event": "E-mail s objednávkou prijatý na objednavky@commander.sk", "actor": "Systém", "timestamp": "2026-08-13T08:40:00" },
        { "event": "E-mail presunutý do priečinka „Na schválenie“", "actor": "Systém", "timestamp": "2026-08-13T08:40:05" },
        { "event": "Extrakcia údajov z objednávky a technických preukazov dokončená", "actor": "AI Automatizačný systém", "timestamp": "2026-08-13T08:41:30" },
        { "event": "Automatizované kontroly dokončené, odporúčanie: červené (nesúlad EČV)", "actor": "AI Automatizačný systém", "timestamp": "2026-08-13T08:42:00" },
        { "event": "E-mail o nesúlade odoslaný zodpovednému obchodníkovi, e-mail presunutý do „Zamietnutá“", "actor": "Systém", "timestamp": "2026-08-13T08:42:15" }
      ]
    },
    { "id": "CMD-2026-0145", "status": "awaiting_approval", "recommendation": "orange", "autoRejected": false, "dateReceived": "2026-08-12T13:20:00",
      "customer": { "name": "Gama Doprava a.s.", "segment": "Právnická osoba", "identifierLabel": "IČO", "identifierValue": "36123456", "dic": "2021123456", "icDph": "SK2021123456", "address": "Košická 8, 917 01 Trnava, Slovensko", "contactName": "Marek Dvorský", "email": "m.dvorsky@gamadoprava.sk", "phone": "+421 902 666 777", "billingEmail": "faktury@gamadoprava.sk" },
      "salesperson": { "name": "Roman Petrík", "email": "r.petrik@commander.sk" },
      "orderItems": [ { "name": "GPS jednotka CMD-200", "unitPriceExVat": 89.0, "unitPriceIncVat": 106.8, "qty": 2 }, { "name": "Montáž GPS jednotky", "unitPriceExVat": 25.0, "unitPriceIncVat": 30.0, "qty": 2 } ],
      "monthlySubscriptions": [ { "name": "Paušál Standard", "unitPriceExVat": 9.9, "unitPriceIncVat": 11.88, "qty": 2 } ],
      "vehicles": [
        { "orderData": { "type": "Dodávka", "make": "Ford", "model": "Transit", "plate": "TT100GD", "vin": "WF0XXXTTGXKY12345", "year": 2023, "fuel": "Nafta", "tankVolume1": 80, "tankVolume2": null, "batteryCapacity": null }, "tpData": { "plate": "TT100GD", "owner": "Gama Doprava a.s.", "ownerId": "36123456", "type": "Dodávka", "make": "Ford", "model": "Transit", "vin": "WF0XXXTTGXKY12345", "fuel": "Nafta", "tankVolume": 80, "power": "125 kW", "color": "Biela", "consumption": "8.9 l/100km" }, "mismatchFields": [] },
        { "orderData": { "type": "Dodávka", "make": "Ford", "model": "Transit", "plate": "TT101GD", "vin": "WF0XXXTTGXKY54321", "year": 2023, "fuel": "Nafta", "tankVolume1": 80, "tankVolume2": null, "batteryCapacity": null }, "tpData": { "plate": "TT101GD", "owner": "Gama Doprava a.s.", "ownerId": "36123456", "type": "Dodávka", "make": "Ford", "model": "Transit", "vin": "WF0XXXTTGXKY54321", "fuel": "Nafta", "tankVolume": 80, "power": "125 kW", "color": "Biela", "consumption": "8.9 l/100km" }, "mismatchFields": [] }
      ],
      "checks": [
        { "key": "plate_match", "label": "Zhoda EČV (Objednávka vs. TP)", "result": "match", "reasoning": "EČV na objednávke sa zhoduje s EČV na technickom preukaze pre obe vozidlá." },
        { "key": "owner_match", "label": "Zhoda odberateľa a vlastníka vozidla", "result": "match", "reasoning": "Gama Doprava a.s. je zhodná s vlastníkom uvedeným na technických preukazoch." },
        { "key": "ico_match", "label": "Zhoda IČO", "result": "match", "reasoning": "IČO na objednávke (36123456) sa zhoduje s IČO na technických preukazoch." },
        { "key": "signature", "label": "Podpis a pečiatka objednávky", "result": "match", "reasoning": "Objednávka je podpísaná a opečiatkovaná, názov na pečiatke zodpovedá názvu firmy." },
        { "key": "erp_existence", "label": "Existencia zákazníka v ABRA", "result": "match", "reasoning": "Existujúci zákazník nájdený v ABRA, ID zákazníka: A-51009." },
        { "key": "finstat", "label": "Kontrola likvidity (Finstat)", "result": "mismatch", "reasoning": "Finstat eviduje záväzok po splatnosti vo výške 1 240 € — vyžaduje sa manuálne posúdenie." },
        { "key": "erp_debt", "label": "Kontrola dlhu voči Commander Services (ABRA)", "result": "match", "reasoning": "Žiadny evidovaný dlh voči Commander Services." },
        { "key": "advance_invoice", "label": "Nezaplatená zálohová faktúra", "result": "match", "reasoning": "Zákazník nemá žiadnu nezaplatenú zálohovú faktúru." }
      ],
      "aiRecommendation": { "color": "orange", "summary": "Existujúci zákazník, dokumentačné kontroly v poriadku. Kontrola likvidity (Finstat) neprešla — vyžaduje sa manuálne posúdenie pred schválením." },
      "decision": null,
      "timeline": [
        { "event": "E-mail s objednávkou prijatý na objednavky@commander.sk", "actor": "Systém", "timestamp": "2026-08-12T13:20:00" },
        { "event": "E-mail presunutý do priečinka „Na schválenie“", "actor": "Systém", "timestamp": "2026-08-12T13:20:05" },
        { "event": "Extrakcia údajov z objednávky a technických preukazov dokončená", "actor": "AI Automatizačný systém", "timestamp": "2026-08-12T13:21:40" },
        { "event": "Automatizované kontroly dokončené, odporúčanie: oranžové (Finstat)", "actor": "AI Automatizačný systém", "timestamp": "2026-08-12T13:22:10" },
        { "event": "Prípad odoslaný na manuálne posúdenie BackOffice, e-mail presunutý do „Čaká Na Schválenie“", "actor": "Systém", "timestamp": "2026-08-12T13:22:12" }
      ]
    },
    { "id": "CMD-2026-0146", "status": "approved", "recommendation": "green", "autoRejected": false, "dateReceived": "2026-08-10T10:02:00",
      "customer": { "name": "Delta Fleet s.r.o.", "segment": "Právnická osoba", "identifierLabel": "IČO", "identifierValue": "44987654", "dic": "2022987654", "icDph": "SK2022987654", "address": "Nitrianska 22, 949 01 Nitra, Slovensko", "contactName": "Lucia Petráková", "email": "l.petrakova@deltafleet.sk", "phone": "+421 903 888 999", "billingEmail": "faktury@deltafleet.sk" },
      "salesperson": { "name": "Zuzana Kováčová", "email": "z.kovacova@commander.sk" },
      "orderItems": [ { "name": "GPS jednotka CMD-200", "unitPriceExVat": 89.0, "unitPriceIncVat": 106.8, "qty": 2 }, { "name": "Montáž GPS jednotky", "unitPriceExVat": 25.0, "unitPriceIncVat": 30.0, "qty": 2 } ],
      "monthlySubscriptions": [ { "name": "Paušál Standard", "unitPriceExVat": 9.9, "unitPriceIncVat": 11.88, "qty": 2 } ],
      "vehicles": [
        { "orderData": { "type": "Dodávka", "make": "Toyota", "model": "Proace", "plate": "NR200DF", "vin": "VNKKB4M27JA123456", "year": 2022, "fuel": "Nafta", "tankVolume1": 60, "tankVolume2": null, "batteryCapacity": null }, "tpData": { "plate": "NR200DF", "owner": "Delta Fleet s.r.o.", "ownerId": "44987654", "type": "Dodávka", "make": "Toyota", "model": "Proace", "vin": "VNKKB4M27JA123456", "fuel": "Nafta", "tankVolume": 60, "power": "96 kW", "color": "Biela", "consumption": "7.1 l/100km" }, "mismatchFields": [] },
        { "orderData": { "type": "Dodávka", "make": "Toyota", "model": "Proace", "plate": "NR201DF", "vin": "VNKKB4M27JA654321", "year": 2022, "fuel": "Nafta", "tankVolume1": 60, "tankVolume2": null, "batteryCapacity": null }, "tpData": { "plate": "NR201DF", "owner": "Delta Fleet s.r.o.", "ownerId": "44987654", "type": "Dodávka", "make": "Toyota", "model": "Proace", "vin": "VNKKB4M27JA654321", "fuel": "Nafta", "tankVolume": 60, "power": "96 kW", "color": "Biela", "consumption": "7.1 l/100km" }, "mismatchFields": [] }
      ],
      "checks": [
        { "key": "plate_match", "label": "Zhoda EČV (Objednávka vs. TP)", "result": "match", "reasoning": "EČV na objednávke sa zhoduje s EČV na technickom preukaze pre obe vozidlá." },
        { "key": "owner_match", "label": "Zhoda odberateľa a vlastníka vozidla", "result": "match", "reasoning": "Delta Fleet s.r.o. je zhodná s vlastníkom uvedeným na technických preukazoch." },
        { "key": "ico_match", "label": "Zhoda IČO", "result": "match", "reasoning": "IČO na objednávke (44987654) sa zhoduje s IČO na technických preukazoch." },
        { "key": "signature", "label": "Podpis a pečiatka objednávky", "result": "match", "reasoning": "Objednávka je podpísaná a opečiatkovaná, názov na pečiatke zodpovedá názvu firmy." },
        { "key": "erp_existence", "label": "Existencia zákazníka v ABRA", "result": "match", "reasoning": "Existujúci zákazník nájdený v ABRA, ID zákazníka: A-63321." },
        { "key": "finstat", "label": "Kontrola likvidity (Finstat)", "result": "match", "reasoning": "Finstat neeviduje žiadny záväzok po splatnosti pre daný subjekt." },
        { "key": "erp_debt", "label": "Kontrola dlhu voči Commander Services (ABRA)", "result": "match", "reasoning": "Žiadny evidovaný dlh voči Commander Services." },
        { "key": "advance_invoice", "label": "Nezaplatená zálohová faktúra", "result": "match", "reasoning": "Zákazník nemá žiadnu nezaplatenú zálohovú faktúru." }
      ],
      "aiRecommendation": { "color": "green", "summary": "Všetky kontroly prebehli úspešne. Objednávka je pripravená na schválenie." },
      "decision": { "status": "approved", "decidedBy": "Denisa Horváthová", "role": "BackOffice", "note": "Všetky údaje skontrolované, zákazník má bezproblémovú platobnú históriu. Schválené na ďalšie spracovanie.", "timestamp": "2026-08-11T09:15:00" },
      "timeline": [
        { "event": "E-mail s objednávkou prijatý na objednavky@commander.sk", "actor": "Systém", "timestamp": "2026-08-10T10:02:00" },
        { "event": "E-mail presunutý do priečinka „Na schválenie“", "actor": "Systém", "timestamp": "2026-08-10T10:02:05" },
        { "event": "Extrakcia údajov z objednávky a technických preukazov dokončená", "actor": "AI Automatizačný systém", "timestamp": "2026-08-10T10:03:30" },
        { "event": "Automatizované kontroly dokončené, odporúčanie: zelené", "actor": "AI Automatizačný systém", "timestamp": "2026-08-10T10:04:00" },
        { "event": "Prípad odoslaný na schválenie BackOffice, e-mail presunutý do „Čaká Na Schválenie“", "actor": "Systém", "timestamp": "2026-08-10T10:04:02" },
        { "event": "Objednávka schválená v BackOffice, e-mail presunutý do „Schválené“", "actor": "Denisa Horváthová", "timestamp": "2026-08-11T09:15:00" }
      ]
    },
    { "id": "CMD-2026-0147", "status": "rejected", "recommendation": "green", "autoRejected": false, "dateReceived": "2026-08-11T15:30:00",
      "customer": { "name": "Studio Nova s.r.o.", "segment": "Právnická osoba", "identifierLabel": "IČO", "identifierValue": "52233445", "dic": "2120233445", "icDph": "SK2120233445", "address": "Prešovská 3, 080 01 Prešov, Slovensko", "contactName": "Tomáš Kolár", "email": "t.kolar@studionova.sk", "phone": "+421 904 111 222", "billingEmail": "faktury@studionova.sk" },
      "salesperson": { "name": "Roman Petrík", "email": "r.petrik@commander.sk" },
      "orderItems": [ { "name": "GPS jednotka CMD-200", "unitPriceExVat": 89.0, "unitPriceIncVat": 106.8, "qty": 1 }, { "name": "Montáž GPS jednotky", "unitPriceExVat": 25.0, "unitPriceIncVat": 30.0, "qty": 1 } ],
      "monthlySubscriptions": [ { "name": "Paušál Standard", "unitPriceExVat": 9.9, "unitPriceIncVat": 11.88, "qty": 1 } ],
      "vehicles": [
        { "orderData": { "type": "Osobné vozidlo", "make": "Škoda", "model": "Superb", "plate": "PO321SN", "vin": "TMBAG7NP0J0123456", "year": 2021, "fuel": "Benzín", "tankVolume1": 66, "tankVolume2": null, "batteryCapacity": null }, "tpData": { "plate": "PO321SN", "owner": "Studio Nova s.r.o.", "ownerId": "52233445", "type": "Osobné vozidlo", "make": "Škoda", "model": "Superb", "vin": "TMBAG7NP0J0123456", "fuel": "Benzín", "tankVolume": 66, "power": "110 kW", "color": "Čierna", "consumption": "6.8 l/100km" }, "mismatchFields": [] }
      ],
      "checks": [
        { "key": "plate_match", "label": "Zhoda EČV (Objednávka vs. TP)", "result": "match", "reasoning": "EČV na objednávke sa zhoduje s EČV na technickom preukaze." },
        { "key": "owner_match", "label": "Zhoda odberateľa a vlastníka vozidla", "result": "match", "reasoning": "Studio Nova s.r.o. je zhodná s vlastníkom uvedeným na technickom preukaze." },
        { "key": "ico_match", "label": "Zhoda IČO", "result": "match", "reasoning": "IČO na objednávke (52233445) sa zhoduje s IČO na technickom preukaze." },
        { "key": "signature", "label": "Podpis a pečiatka objednávky", "result": "match", "reasoning": "Objednávka je podpísaná a opečiatkovaná, názov na pečiatke zodpovedá názvu firmy." },
        { "key": "erp_existence", "label": "Existencia zákazníka v ABRA", "result": "match", "reasoning": "Existujúci zákazník nájdený v ABRA, ID zákazníka: A-40217." },
        { "key": "finstat", "label": "Kontrola likvidity (Finstat)", "result": "match", "reasoning": "Finstat neeviduje žiadny záväzok po splatnosti pre daný subjekt." },
        { "key": "erp_debt", "label": "Kontrola dlhu voči Commander Services (ABRA)", "result": "match", "reasoning": "Žiadny evidovaný dlh voči Commander Services." },
        { "key": "advance_invoice", "label": "Nezaplatená zálohová faktúra", "result": "match", "reasoning": "Zákazník nemá žiadnu nezaplatenú zálohovú faktúru." }
      ],
      "aiRecommendation": { "color": "green", "summary": "Všetky kontroly prebehli úspešne. Objednávka je pripravená na schválenie." },
      "decision": { "status": "rejected", "decidedBy": "Denisa Horváthová", "role": "BackOffice", "note": "Zákazník má už aktívnu objednávku s rovnakou konfiguráciou vozidla (podozrenie na duplicitný zápis). Vrátené obchodníkovi Romanovi Petríkovi na overenie pred opätovným odoslaním.", "timestamp": "2026-08-12T14:05:00" },
      "timeline": [
        { "event": "E-mail s objednávkou prijatý na objednavky@commander.sk", "actor": "Systém", "timestamp": "2026-08-11T15:30:00" },
        { "event": "E-mail presunutý do priečinka „Na schválenie“", "actor": "Systém", "timestamp": "2026-08-11T15:30:04" },
        { "event": "Extrakcia údajov z objednávky a technického preukazu dokončená", "actor": "AI Automatizačný systém", "timestamp": "2026-08-11T15:31:20" },
        { "event": "Automatizované kontroly dokončené, odporúčanie: zelené", "actor": "AI Automatizačný systém", "timestamp": "2026-08-11T15:31:50" },
        { "event": "Prípad odoslaný na schválenie BackOffice, e-mail presunutý do „Čaká Na Schválenie“", "actor": "Systém", "timestamp": "2026-08-11T15:31:52" },
        { "event": "Objednávka zamietnutá v BackOffice (obchodné dôvody), e-mail presunutý do „Zamietnuté“", "actor": "Denisa Horváthová", "timestamp": "2026-08-12T14:05:00" }
      ]
    },
    { "id": "CMD-2026-0148", "status": "pending_extraction", "recommendation": null, "autoRejected": false, "dateReceived": "2026-08-18T08:55:00",
      "customer": { "name": "Ján Baláž", "segment": "Fyzická osoba – podnikateľ", "identifierLabel": "Rodné číslo", "identifierValue": "750310/5678", "dic": null, "icDph": null, "address": "Sládkovičova 14, 974 01 Banská Bystrica, Slovensko", "contactName": "Ján Baláž", "email": "jan.balaz@email.sk", "phone": "+421 907 333 444", "billingEmail": "jan.balaz@email.sk" },
      "salesperson": { "name": "Zuzana Kováčová", "email": "z.kovacova@commander.sk" },
      "orderItems": [], "monthlySubscriptions": [], "vehicles": [], "checks": [], "aiRecommendation": null, "decision": null,
      "extractionNote": "AI extrakcia údajov z objednávky a technického preukazu prebieha. Výsledok bude dostupný do niekoľkých minút.",
      "timeline": [
        { "event": "E-mail s objednávkou prijatý na objednavky@commander.sk", "actor": "Systém", "timestamp": "2026-08-18T08:55:00" },
        { "event": "E-mail presunutý do priečinka „Na schválenie“", "actor": "Systém", "timestamp": "2026-08-18T08:55:04" },
        { "event": "Extrakcia údajov prebieha", "actor": "AI Automatizačný systém", "timestamp": "2026-08-18T08:55:10" }
      ]
    }
  ]
};

const STORAGE_KEY = "commanderProtoDecisions";

function getOverrides() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch (e) {
    return {};
  }
}

function saveDecision(caseId, decision) {
  const overrides = getOverrides();
  overrides[caseId] = decision;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides));
}

function resetDemoData() {
  localStorage.removeItem(STORAGE_KEY);
}

function applyOverride(baseCase, override) {
  if (!override) return baseCase;
  const merged = JSON.parse(JSON.stringify(baseCase));
  merged.status = override.status;
  merged.decision = override;
  merged.timeline = merged.timeline.concat([
    {
      event: override.status === "approved" ? "Objednávka schválená v BackOffice, e-mail presunutý do „Schválené“" : "Objednávka zamietnutá v BackOffice, e-mail presunutý do „Zamietnuté“",
      actor: override.decidedBy,
      timestamp: override.timestamp
    }
  ]);
  return merged;
}

async function loadCases() {
  let data = MOCK_DATA;
  try {
    const res = await fetch("mock-data.json", { cache: "no-store" });
    if (res.ok) data = await res.json();
  } catch (e) {
    /* file:// fetch blocked — use embedded MOCK_DATA */
  }
  const overrides = getOverrides();
  return data.cases.map((c) => applyOverride(c, overrides[c.id]));
}

async function getCaseById(id) {
  const cases = await loadCases();
  return cases.find((c) => c.id === id) || null;
}

function getCaseIdFromUrl() {
  return new URLSearchParams(window.location.search).get("case");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  requestAnimationFrame(() => toast.classList.add("is-visible"));
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove("is-visible"), 3200);
}

function formatDate(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  const date = d.toLocaleDateString("sk-SK", { day: "2-digit", month: "short", year: "numeric" });
  const time = d.toLocaleTimeString("sk-SK", { hour: "2-digit", minute: "2-digit" });
  return `${date}, ${time}`;
}

function formatMoney(value) {
  if (value === null || value === undefined) return "—";
  return value.toLocaleString("sk-SK", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";
}

function statusLabel(status) {
  return (
    {
      pending_extraction: "Prebieha extrakcia",
      awaiting_approval: "Čaká na schválenie",
      approved: "Schválené",
      rejected: "Zamietnuté"
    }[status] || status
  );
}

function statusBadgeClass(status) {
  return (
    {
      pending_extraction: "badge--gray",
      awaiting_approval: "badge--dark",
      approved: "badge--green",
      rejected: "badge--red"
    }[status] || "badge--gray"
  );
}

function recommendationLabel(color) {
  return { green: "Súlad", orange: "Na posúdenie", red: "Nesúlad" }[color] || "—";
}

function recommendationBadgeClass(color) {
  return { green: "badge--green", orange: "badge--orange", red: "badge--red" }[color] || "badge--gray";
}

function checkBadgeClass(result) {
  return { match: "badge--green", mismatch: "badge--red", not_applicable: "badge--gray" }[result] || "badge--gray";
}

function checkResultLabel(result) {
  return { match: "Súlad", mismatch: "Nesúlad", not_applicable: "Neaplikovateľné" }[result] || result;
}

function badgeHtml(className, label) {
  return `<span class="badge ${className}"><span class="badge__dot"></span>${label}</span>`;
}

function initResetButton() {
  const btn = document.getElementById("resetDemoBtn");
  if (!btn) return;
  btn.addEventListener("click", () => {
    resetDemoData();
    showToast("Demo dáta boli obnovené.");
    setTimeout(() => {
      window.location.href = "queue.html";
    }, 500);
  });
}

/* ---------------------------------------------------------------------- */
/* Queue page                                                             */
/* ---------------------------------------------------------------------- */

function initQueuePage() {
  const tbody = document.getElementById("casesTableBody");
  if (!tbody) return;

  const tabs = Array.from(document.querySelectorAll(".tab"));
  const searchInput = document.getElementById("searchInput");
  const emptyState = document.getElementById("emptyState");
  let allCases = [];
  let activeFilter = "all";

  function targetPage(c) {
    if (c.status === "approved" || c.status === "rejected") return `audit.html?case=${c.id}`;
    return `review.html?case=${c.id}`;
  }

  function renderRows() {
    const query = (searchInput.value || "").trim().toLowerCase();
    const filtered = allCases.filter((c) => {
      const matchesFilter = activeFilter === "all" || c.status === activeFilter;
      const matchesQuery =
        !query ||
        c.id.toLowerCase().includes(query) ||
        c.customer.name.toLowerCase().includes(query) ||
        c.customer.identifierValue.toLowerCase().includes(query);
      return matchesFilter && matchesQuery;
    });

    tbody.innerHTML = "";
    emptyState.hidden = filtered.length > 0;

    filtered.forEach((c) => {
      const tr = document.createElement("tr");
      const isPending = c.status === "pending_extraction";
      if (isPending) tr.classList.add("is-disabled");

      const recommendationCell = c.recommendation
        ? badgeHtml(recommendationBadgeClass(c.recommendation), recommendationLabel(c.recommendation))
        : `<span class="cell-secondary">—</span>`;

      tr.innerHTML = `
        <td class="cell-primary">${c.id}</td>
        <td>
          <div class="cell-primary">${c.customer.name}</div>
          <div class="cell-secondary">${c.customer.contactName}</div>
        </td>
        <td>${c.customer.identifierValue}</td>
        <td>${formatDate(c.dateReceived)}</td>
        <td>${c.vehicles.length || "—"}</td>
        <td>${recommendationCell}</td>
        <td>${badgeHtml(statusBadgeClass(c.status), statusLabel(c.status))}</td>
      `;

      tr.addEventListener("click", () => {
        if (isPending) {
          showToast("Extrakcia údajov AI pre túto objednávku ešte prebieha.");
          return;
        }
        window.location.href = targetPage(c);
      });

      tbody.appendChild(tr);
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("is-active"));
      tab.classList.add("is-active");
      activeFilter = tab.dataset.filter;
      renderRows();
    });
  });

  searchInput.addEventListener("input", renderRows);

  loadCases().then((cases) => {
    allCases = cases.slice().sort((a, b) => new Date(b.dateReceived) - new Date(a.dateReceived));
    renderRows();
  });
}

/* ---------------------------------------------------------------------- */
/* Review page                                                            */
/* ---------------------------------------------------------------------- */

function renderVehicleBlock(vehicle, index) {
  const mismatch = vehicle.mismatchFields || [];
  const field = (key, label, orderVal, tpVal) => {
    const isMismatch = mismatch.includes(key);
    const cls = isMismatch ? "field--mismatch" : "";
    return `<dt class="${cls}">${label}</dt><dd class="${cls}">${orderVal}</dd>`;
  };

  return `
    <div class="vehicle-block">
      <div class="vehicle-block__title">
        Vozidlo č. ${index + 1} — ${vehicle.orderData.make} ${vehicle.orderData.model}
        ${mismatch.length ? badgeHtml("badge--red", "Nesúlad") : badgeHtml("badge--green", "Súlad")}
      </div>
      <div class="vehicle-compare">
        <div>
          <h4>Z objednávky</h4>
          <dl class="field-list">
            ${field("plate", "EČV", vehicle.orderData.plate, "")}
            <dt>VIN</dt><dd>${vehicle.orderData.vin}</dd>
            <dt>Druh</dt><dd>${vehicle.orderData.type}</dd>
            <dt>Rok výroby</dt><dd>${vehicle.orderData.year}</dd>
            <dt>Palivo</dt><dd>${vehicle.orderData.fuel}</dd>
            <dt>Objem nádrže</dt><dd>${vehicle.orderData.tankVolume1 || "—"} l</dd>
          </dl>
        </div>
        <div>
          <h4>Z technického preukazu</h4>
          <dl class="field-list">
            <dt class="${mismatch.includes("plate") ? "field--mismatch" : ""}">EČV</dt>
            <dd class="${mismatch.includes("plate") ? "field--mismatch" : ""}">${vehicle.tpData.plate}</dd>
            <dt>Vlastník</dt><dd>${vehicle.tpData.owner}</dd>
            <dt>VIN</dt><dd>${vehicle.tpData.vin}</dd>
            <dt>Výkon</dt><dd>${vehicle.tpData.power}</dd>
            <dt>Farba</dt><dd>${vehicle.tpData.color}</dd>
            <dt>Spotreba</dt><dd>${vehicle.tpData.consumption}</dd>
          </dl>
        </div>
      </div>
    </div>
  `;
}

function renderChecksList(checks) {
  return checks
    .map(
      (check) => `
      <li class="check-item">
        ${badgeHtml(checkBadgeClass(check.result), checkResultLabel(check.result))}
        <div>
          <div class="check-item__label">${check.label}</div>
          <div class="check-item__reasoning">${check.reasoning}</div>
        </div>
      </li>`
    )
    .join("");
}

function renderRecommendationBanner(rec) {
  if (!rec) {
    return `<div class="pending-banner"><span class="spinner"></span> AI odporúčanie zatiaľ nie je k dispozícii — extrakcia prebieha.</div>`;
  }
  const icon = { green: "✓", orange: "!", red: "✕" }[rec.color] || "•";
  const title = { green: "Odporúčanie: Schváliť", orange: "Odporúčanie: Manuálne posúdiť", red: "Odporúčanie: Zamietnuté" }[rec.color];
  return `
    <div class="recommendation-banner is-${rec.color}">
      <div class="recommendation-banner__icon">${icon}</div>
      <div>
        <div class="recommendation-banner__title">${title}</div>
        <div class="recommendation-banner__text">${rec.summary}</div>
      </div>
    </div>
  `;
}

function renderOrderItemsTable(items, title) {
  if (!items.length) return "";
  const rows = items
    .map(
      (item) => `
      <tr>
        <td>${item.name}</td>
        <td>${item.qty} ks</td>
        <td>${formatMoney(item.unitPriceExVat)}</td>
        <td>${formatMoney(item.unitPriceIncVat)}</td>
      </tr>`
    )
    .join("");
  return `
    <h3>${title}</h3>
    <table class="mini-table">
      <thead><tr><th>Položka</th><th>Počet</th><th>Cena bez DPH</th><th>Cena s DPH</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
  `;
}

function renderDecisionPanel(c, onDecided) {
  const panel = document.getElementById("decisionPanel");

  if (c.autoRejected) {
    panel.innerHTML = `
      <h2>Rozhodnutie</h2>
      <div class="decision-record">
        <div class="decision-record__status">
          ${badgeHtml("badge--red", "Automaticky zamietnuté")}
        </div>
        <div class="decision-record__meta">${c.decision.decidedBy} · ${formatDate(c.decision.timestamp)}</div>
        <div class="decision-record__note">${c.decision.note}</div>
      </div>
    `;
    return;
  }

  if (c.decision) {
    const badgeCls = c.decision.status === "approved" ? "badge--green" : "badge--red";
    const badgeLbl = c.decision.status === "approved" ? "Schválené" : "Zamietnuté";
    panel.innerHTML = `
      <h2>Rozhodnutie</h2>
      <div class="decision-record">
        <div class="decision-record__status">${badgeHtml(badgeCls, badgeLbl)}</div>
        <div class="decision-record__meta">${c.decision.decidedBy} (${c.decision.role}) · ${formatDate(c.decision.timestamp)}</div>
        ${c.decision.note ? `<div class="decision-record__note">${c.decision.note}</div>` : ""}
      </div>
    `;
    return;
  }

  if (c.status === "pending_extraction") {
    panel.innerHTML = `<h2>Rozhodnutie</h2><div class="pending-banner"><span class="spinner"></span> Čaká sa na dokončenie extrakcie údajov.</div>`;
    return;
  }

  panel.innerHTML = `
    <h2>Rozhodnutie</h2>
    <textarea id="decisionNote" placeholder="Poznámka k rozhodnutiu (nepovinné)…"></textarea>
    <div class="decision-panel__actions">
      <button class="btn btn--primary" id="approveBtn">Schváliť</button>
      <button class="btn btn--danger" id="rejectBtn">Zamietnuť</button>
    </div>
  `;

  document.getElementById("approveBtn").addEventListener("click", () => onDecided("approved"));
  document.getElementById("rejectBtn").addEventListener("click", () => onDecided("rejected"));
}

function initReviewPage() {
  const root = document.getElementById("orderDataFields");
  if (!root) return;

  const caseId = getCaseIdFromUrl();

  getCaseById(caseId).then((c) => {
    if (!c) {
      document.querySelector(".content").innerHTML = `<div class="card"><h2>Prípad nenájdený</h2><p>Žiadny prípad nezodpovedá reťazcu „${caseId}“. <a href="queue.html">Späť na Čaká na schválenie</a>.</p></div>`;
      return;
    }

    document.title = `Commander — Kontrola objednávky ${c.id}`;
    document.getElementById("caseTitle").textContent = `Kontrola objednávky — ${c.id}`;
    document.getElementById("caseSubtitle").textContent = `${c.customer.name} · Prijaté ${formatDate(c.dateReceived)}`;

    document.getElementById("orderDataFields").innerHTML = `
      <dt>${c.customer.identifierLabel}</dt><dd>${c.customer.identifierValue}</dd>
      <dt>Zákazník</dt><dd>${c.customer.name}</dd>
      <dt>Segment</dt><dd>${c.customer.segment}</dd>
      <dt>Adresa</dt><dd>${c.customer.address}</dd>
      <dt>Kontakt</dt><dd>${c.customer.contactName}</dd>
      <dt>E-mail</dt><dd>${c.customer.email}</dd>
      <dt>Telefón</dt><dd>${c.customer.phone}</dd>
      <dt>Fakturačný e-mail</dt><dd>${c.customer.billingEmail}</dd>
      <dt>DIČ</dt><dd>${c.customer.dic || "—"}</dd>
      <dt>IČ DPH</dt><dd>${c.customer.icDph || "—"}</dd>
      <dt>Obchodník</dt><dd>${c.salesperson.name}</dd>
    `;

    document.getElementById("orderItemsTable").outerHTML =
      `<div id="orderItemsTable">${renderOrderItemsTable(c.orderItems, "Položky objednávky")}</div>`;
    document.getElementById("subscriptionsTable").outerHTML =
      `<div id="subscriptionsTable">${renderOrderItemsTable(c.monthlySubscriptions, "Mesačné paušály")}</div>`;

    const vehiclesContainer = document.getElementById("vehiclesContainer");
    if (c.vehicles.length) {
      vehiclesContainer.innerHTML = c.vehicles.map((v, i) => renderVehicleBlock(v, i)).join("");
    } else {
      vehiclesContainer.innerHTML = `<div class="pending-banner"><span class="spinner"></span> ${c.extractionNote || "Extrakcia údajov o vozidlách prebieha."}</div>`;
    }

    document.getElementById("checksList").innerHTML = c.checks.length
      ? renderChecksList(c.checks)
      : `<li class="check-item"><span class="badge badge--gray">…</span><div><div class="check-item__label">Kontroly zatiaľ neboli spustené</div><div class="check-item__reasoning">Čaká sa na dokončenie extrakcie údajov.</div></div></li>`;

    document.getElementById("recommendationBanner").innerHTML = renderRecommendationBanner(c.aiRecommendation);

    renderDecisionPanel(c, (decisionStatus) => {
      const note = document.getElementById("decisionNote").value.trim();
      const decision = {
        status: decisionStatus,
        decidedBy: "Denisa Horváthová",
        role: "BackOffice",
        note: note || (decisionStatus === "approved" ? "Schválené bez dodatočnej poznámky." : "Zamietnuté bez dodatočnej poznámky."),
        timestamp: new Date().toISOString()
      };
      saveDecision(c.id, decision);
      showToast(decisionStatus === "approved" ? "Objednávka bola schválená." : "Objednávka bola zamietnutá.");
      setTimeout(() => {
        window.location.href = `audit.html?case=${c.id}`;
      }, 700);
    });
  });
}

/* ---------------------------------------------------------------------- */
/* Audit page                                                             */
/* ---------------------------------------------------------------------- */

function renderTimeline(events) {
  return events
    .map(
      (e) => `
      <li>
        <div class="timeline__event">${e.event}</div>
        <div class="timeline__meta">${e.actor} · ${formatDate(e.timestamp)}</div>
      </li>`
    )
    .join("");
}

function initAuditPage() {
  const root = document.getElementById("decisionSummary");
  if (!root) return;

  const caseId = getCaseIdFromUrl();

  getCaseById(caseId).then((c) => {
    if (!c) {
      document.querySelector(".content").innerHTML = `<div class="card"><h2>Prípad nenájdený</h2><p>Žiadny prípad nezodpovedá reťazcu „${caseId}“. <a href="queue.html">Späť na Čaká na schválenie</a>.</p></div>`;
      return;
    }

    document.title = `Commander — Audit objednávky ${c.id}`;
    document.getElementById("caseTitle").textContent = `Audit objednávky — ${c.id}`;
    document.getElementById("caseSubtitle").textContent = `${c.customer.name} · ${statusLabel(c.status)}`;

    const decision = c.decision;
    const badgeCls = decision ? (decision.status === "approved" ? "badge--green" : "badge--red") : "badge--gray";
    const badgeLbl = decision ? (decision.status === "approved" ? "Schválené" : "Zamietnuté") : statusLabel(c.status);

    document.getElementById("decisionSummary").innerHTML = `
      <div>
        <div class="decision-record__status">${badgeHtml(badgeCls, badgeLbl)}</div>
        <div class="decision-summary__meta">
          ${decision ? `${decision.decidedBy} (${decision.role}) · ${formatDate(decision.timestamp)}` : "Zatiaľ nebolo zaznamenané žiadne rozhodnutie."}
        </div>
      </div>
      ${c.aiRecommendation ? badgeHtml(recommendationBadgeClass(c.aiRecommendation.color), "AI: " + recommendationLabel(c.aiRecommendation.color)) : ""}
    `;

    if (decision && decision.note) {
      document.getElementById("decisionSummary").insertAdjacentHTML(
        "beforeend",
        `<div class="decision-record__note" style="flex-basis:100%">${decision.note}</div>`
      );
    }

    document.getElementById("auditOrderFields").innerHTML = `
      <dt>${c.customer.identifierLabel}</dt><dd>${c.customer.identifierValue}</dd>
      <dt>Zákazník</dt><dd>${c.customer.name}</dd>
      <dt>Adresa</dt><dd>${c.customer.address}</dd>
      <dt>Kontakt</dt><dd>${c.customer.contactName} · ${c.customer.email}</dd>
      <dt>Obchodník</dt><dd>${c.salesperson.name}</dd>
    `;

    document.getElementById("auditVehicles").innerHTML = c.vehicles.length
      ? c.vehicles.map((v, i) => renderVehicleBlock(v, i)).join("")
      : `<p class="cell-secondary">Žiadne vozidlá neboli extrahované.</p>`;

    document.getElementById("auditChecks").innerHTML = c.checks.length
      ? renderChecksList(c.checks)
      : `<p class="cell-secondary">Kontroly neboli spustené.</p>`;

    document.getElementById("timelineList").innerHTML = renderTimeline(c.timeline);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initResetButton();
  initQueuePage();
  initReviewPage();
  initAuditPage();
});

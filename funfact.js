

const facts = [
    "Visste du att det bara krävs cirka 5 % av energin att smälta ner en gammal aluminiumburk jämfört med att tillverka en ny av malm? Återvunnen aluminium kräver ungefär 8,3 GJ per ton, vilket blir en energibesparing på omkring 95,5 %. Bonusfakta: tre fjärdedelar av all aluminium som någonsin tillverkats används fortfarande idag.",
    "Visste du att maten vi slänger är värre för klimatet än allt flyg i världen? Matsvinn och mat som går förlorad står för 8–10 % av världens utsläpp av växthusgaser, nästan fem gånger så mycket som flyget. Varje dag slängs mat motsvarande ungefär en miljard måltider, trots att en tredjedel av mänskligheten saknar säker tillgång till mat.",
    "Visste du att om världens militärer var ett land skulle de vara en av de största förorenarna på jorden? Militärer står för uppskattningsvis 5,5 % av de globala utsläppen, vilket skulle ge dem det fjärde största koldioxidavtrycket av alla länder. Och då räknas inte ens utsläppen från själva striderna.",
    "Visste du att en ekomärkning inte bara är ett löfte? Enligt EU:s regler kontrolleras ekologiska producenter minst en gång om året för att se att de fortfarande följer reglerna. Åkermark kan inte heller få märkningen direkt: den måste först gå igenom en omställningsperiod där den brukas enligt de ekologiska reglerna innan den räknas som ”omställd”.",
    "Visste du att ingen som lever idag kommer att få se full jämställdhet i nuvarande takt? Enligt World Economic Forums rapport från 2025 dröjer det 123 år innan jämställdhet mellan könen är uppnådd. Bara för den ekonomiska delen beräknas det ta 135 år. Sverige ligger bättre till än de flesta: plats 6."
];

const sourceNames = [
    "International Aluminium Institute",
    "UNEP (2024)",
    "CEOBS & SGR (2022)",
    "Europeiska kommissionen",
    "World Economic Forum (2025)"
];

const sourceLinks = [
    "https://international-aluminium.org/landing/aluminium-recycling-saves-95-of-the-energy-needed-for-primary-aluminium-production/",
    "https://wedocs.unep.org/bitstream/handle/20.500.11822/45275/Food-Waste-Index-2024-key-messages.pdf",
    "https://ceobs.org/estimating-the-militarys-global-greenhouse-gas-emissions/",
    "https://agriculture.ec.europa.eu/farming/organic-farming/organics-glance_sv",
    "https://www.weforum.org/publications/global-gender-gap-report-2025/"
];

let lastFact = -1;

function showFunFact() {
    let number = Math.floor(Math.random() * facts.length);
    while (number == lastFact) {
        number = Math.floor(Math.random() * facts.length);
    }
    lastFact = number;

    document.getElementById("funfacttext").textContent = facts[number];
    document.getElementById("funfactlink").textContent = sourceNames[number];
    document.getElementById("funfactlink").href = sourceLinks[number];
}

export type Country = { code: string; name: string; city: string; tz: string };

const RAW = `SE|Sweden|Stockholm|Europe/Stockholm
PK|Pakistan|Karachi|Asia/Karachi
KH|Cambodia|Phnom Penh|Asia/Phnom_Penh
US|United States|New York|America/New_York
GB|United Kingdom|London|Europe/London
CA|Canada|Toronto|America/Toronto
AU|Australia|Sydney|Australia/Sydney
JP|Japan|Tokyo|Asia/Tokyo
KR|South Korea|Seoul|Asia/Seoul
CN|China|Shanghai|Asia/Shanghai
TH|Thailand|Bangkok|Asia/Bangkok
VN|Vietnam|Ho Chi Minh City|Asia/Ho_Chi_Minh
SG|Singapore|Singapore|Asia/Singapore
MY|Malaysia|Kuala Lumpur|Asia/Kuala_Lumpur
IN|India|New Delhi|Asia/Kolkata
DE|Germany|Berlin|Europe/Berlin
FR|France|Paris|Europe/Paris
AE|United Arab Emirates|Dubai|Asia/Dubai
SA|Saudi Arabia|Riyadh|Asia/Riyadh
BR|Brazil|São Paulo|America/Sao_Paulo
NZ|New Zealand|Auckland|Pacific/Auckland
ES|Spain|Madrid|Europe/Madrid
IT|Italy|Rome|Europe/Rome
NL|Netherlands|Amsterdam|Europe/Amsterdam
NO|Norway|Oslo|Europe/Oslo
DK|Denmark|Copenhagen|Europe/Copenhagen
FI|Finland|Helsinki|Europe/Helsinki
PT|Portugal|Lisbon|Europe/Lisbon
CH|Switzerland|Zurich|Europe/Zurich
IE|Ireland|Dublin|Europe/Dublin
PL|Poland|Warsaw|Europe/Warsaw
GR|Greece|Athens|Europe/Athens
TR|Türkiye|Istanbul|Europe/Istanbul
RU|Russia|Moscow|Europe/Moscow
EG|Egypt|Cairo|Africa/Cairo
ZA|South Africa|Johannesburg|Africa/Johannesburg
NG|Nigeria|Lagos|Africa/Lagos
KE|Kenya|Nairobi|Africa/Nairobi
QA|Qatar|Doha|Asia/Qatar
IR|Iran|Tehran|Asia/Tehran
IL|Israel|Jerusalem|Asia/Jerusalem
BD|Bangladesh|Dhaka|Asia/Dhaka
LK|Sri Lanka|Colombo|Asia/Colombo
NP|Nepal|Kathmandu|Asia/Kathmandu
ID|Indonesia|Jakarta|Asia/Jakarta
PH|Philippines|Manila|Asia/Manila
LA|Laos|Vientiane|Asia/Vientiane
MM|Myanmar|Yangon|Asia/Yangon
HK|Hong Kong|Hong Kong|Asia/Hong_Kong
MX|Mexico|Mexico City|America/Mexico_City
AR|Argentina|Buenos Aires|America/Argentina/Buenos_Aires
CL|Chile|Santiago|America/Santiago
CO|Colombia|Bogotá|America/Bogota
PE|Peru|Lima|America/Lima`;

export const COUNTRIES: Country[] = RAW.split("\n").map((l) => {
  const [code, name, city, tz] = l.split("|");
  return { code, name, city, tz };
});

export const BY_CODE: Record<string, Country> = Object.fromEntries(COUNTRIES.map((c) => [c.code, c]));

/** Always first, always in this order. */
export const PRIORITY = ["SE", "PK", "KH"];

export const DEFAULT_EXTRAS = [
  "US", "GB", "CA", "AU", "JP", "KR", "CN", "TH", "VN",
  "SG", "MY", "IN", "DE", "FR", "AE", "SA", "BR", "NZ",
];

export const flagUrl = (code: string) => `https://flagcdn.com/w80/${code.toLowerCase()}.png`;

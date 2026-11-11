# Calculation methodology

Status: implemented and unit-tested. **Interpretive rules and matching tables are pending review by qualified Jyotish practitioners** before public launch; nothing here claims professional approval.

## 1. Conventions

| Item | Convention |
|---|---|
| Zodiac | Sidereal |
| Ayanamsha | Lahiri (Chitrapaksha) default; Raman, Krishnamurti optional. `A(t) = A₀ + p(T)/3600`, `p(T) = 5028.796195T + 1.1054348T² + 0.00007964T³ − 0.000023857T⁴` (IAU 2006 general precession, arcsec, T in Julian centuries TT). A₀ (J2000): Lahiri 23.8570923°, Raman 22.410791°, KP 23.76024°. Applied ayanamsha = mean + nutation in longitude (IAU 2000B), as Swiss Ephemeris does. |
| Positions | Apparent geocentric ecliptic longitude of date (light-time and aberration), Astronomy Engine `GeoVector` → `Ecliptic` (true ecliptic of date) |
| Nodes | Mean node (Meeus 47.7) default; true node = osculating node from the Moon's geocentric state vector in the true ecliptic of date. Ketu = Rahu + 180°. Nodes treated as always retrograde. |
| Lagna | `λ = atan2(cos θ, −(sin θ cos ε + tan φ sin ε))`, θ = GAST·15° + east longitude, ε = true obliquity |
| Houses | Whole-sign from the Lagna. When time is unknown: from the Moon (Chandra Lagna), clearly labelled. |
| Time | Local time → UTC via IANA zone database (ICU). Detects DST overlap (uses first occurrence, flags) and gap (flags). Manual UTC offset override for times not in the database. Latitudes beyond ±66° refused (house method undefined). |
| Retrograde | Sign of daily motion from positions ±12 h |
| Combustion | Orbs from the Sun: Moon 12°, Mars 17°, Mercury 14° (12° retrograde), Jupiter 11°, Venus 10° (8° retrograde), Saturn 15° |
| Dignity | Exaltation/debilitation (BPHS degrees), moolatrikona ranges, own signs, then natural relation to the sign lord. Not assessed for nodes. |
| Aspects | All grahas 7th; Mars 4th & 8th; Jupiter 5th & 9th; Saturn 3rd & 10th. Nodes: none (schools differ). |

## 2. Unknown and approximate birth times

- **Unknown:** no Lagna, houses from the Moon, Moon's sign/nakshatra checked at 00:00 and 23:59 local; if the nakshatra changes, dasha dates are flagged approximate. Noon is used only for slow-planet positions and is never presented as the birth time.
- **Approximate (±window):** Lagna computed at both ends of the window; if the sign changes, every house-based reading is flagged and the possible Lagnas listed.
- Divisional charts show minutes-per-division of the Lagna (≈ 4 min × 30/n); D9 ≈ 13 min, D60 ≈ 2 min.

## 3. Vimshottari dasha

Order Ketu 7, Venus 20, Sun 6, Moon 10, Mars 7, Rahu 18, Jupiter 16, Saturn 19, Mercury 17 (120 years). Starting lord = lord of the Moon's nakshatra; balance = (1 − fraction traversed) × years. The first mahadasha's virtual start is placed before birth so sub-periods align. Antardasha and pratyantardasha lengths = parent × years(sub)/120, starting with the parent's lord. Year = 365.25 days (configurable).

## 4. Divisional charts (BPHS)

D2 Parashari hora (odd: Leo then Cancer; even: Cancer then Leo); D3 same/5th/9th; D4 same/4th/7th/10th; D7 odd from same, even from 7th; D9 continuous from Aries (movable from same, fixed from 9th, dual from 5th); D10 odd from same, even from 9th; D12 from same; D16 movable Aries, fixed Leo, dual Sagittarius; D20 movable Aries, fixed Sagittarius, dual Leo; D24 odd Leo, even Cancer; D27 fire Aries, earth Cancer, air Libra, water Capricorn; D30 unequal (odd: Mars 5, Saturn 5, Jupiter 8, Mercury 7, Venus 5; even reversed); D40 odd Aries, even Libra; D45 movable Aries, fixed Leo, dual Sagittarius; D60 from same, 0.5° parts.

## 5. Yogas (each result carries rule, evidence, source)

Gajakesari (Jupiter in kendra from Moon; weakness notes), Budhaditya (with commonness caveat), Chandra-Mangala, Sunapha, Anapha, Durudhara, Kemadruma (basic condition + commonly cited cancellations: planet with or in kendra from Moon, planet in kendra from Lagna), Vesi/Vasi/Ubhayachari, Pancha Mahapurusha (own/exaltation in kendra from Lagna), Yogakaraka, kendra–trikona Raja yoga (conjunction, mutual aspect, exchange), Viparita Raja (Harsha, Sarala, Vimala), Dhana (2nd/11th lord with 1st/5th/9th lord, conjunction only), Parivartana.

## 6. Doshas and Saturn cycles

- **Mangal dosha:** Mars in 1, 2, 4, 7, 8, 12 from Lagna, Moon and Venus (2nd house configurable). Cancellations shown: Mars in own sign or exalted. Regional cancellations are not applied.
- **Kaal Sarp:** all seven grahas on one side of the nodal axis; labelled as not described in classical texts.
- **Sade Sati / Kantaka / Ashtama:** Saturn's sidereal sign intervals (3-day scan + bisection to 1 h) relative to the natal Moon; intervals interrupted by retrograde exits shorter than 400 days are merged.

## 7. Panchang

At local sunrise (upper limb, standard refraction): tithi = ⌊(Moon − Sun)/12°⌋; nakshatra of the Moon; yoga = ⌊(Sun + Moon)/13°20′⌋ (sidereal); karana = half-tithi with fixed Kimstughna, Shakuni, Chatushpada, Naga; vara = weekday at sunrise. End times by hourly scan + bisection to 30 s. Rahu Kaal = eighth of daylight (Sun 8th, Mon 2nd, Tue 7th, Wed 5th, Thu 6th, Fri 4th, Sat 3rd). Abhijit = 8th of 15 daytime muhurtas. Observances marked by tithi at sunrise; Ekadashi fasting rules (Smarta/Vaishnava) are not modelled.

## 7a. Daily windows, Choghadiya, Hora (`day.ts`)

All windows are fractions of the day (sunrise → sunset) or night (sunset → next sunrise) at the chosen place.

| Window | Rule | Weekday table (Sun … Sat) |
|---|---|---|
| Rahu Kaal | 1/8 of the day | parts 8, 2, 7, 5, 6, 4, 3 |
| Yamaganda | 1/8 of the day | parts 5, 4, 3, 2, 1, 7, 6 |
| Gulika Kaal | 1/8 of the day | parts 7, 6, 5, 4, 3, 2, 1 |
| Durmuhurta | day muhurta = day/15; night muhurta = night/15 | Sun 14; Mon 9, 12; Tue 4 + night 7; Wed 8; Thu 6, 12; Fri 4, 9; Sat 1, 2 |
| Abhijit | 8th of 15 day muhurtas | Not used on Wednesday (shown with a note) |
| Brahma Muhurta | the muhurta ending one night-muhurta before sunrise (previous night) | — |
| Varjyam (Tyajya) | starts at a nakshatra-specific ghati of the nakshatra's span; lasts 4 ghatis (4/60 of the span) | Ashwini → Revati: 50, 24, 30, 40, 14, 21, 30, 20, 32, 30, 20, 18, 21, 20, 14, 14, 10, 14, 20, 24, 20, 10, 10, 18, 16, 24, 30 |
| Amrit Kaal | as Varjyam, nakshatra-specific start ghati, 4 ghatis | 42, 48, 54, 52, 38, 35, 54, 44, 56, 54, 44, 42, 45, 44, 38, 38, 34, 38, 44, 48, 44, 34, 34, 42, 40, 48, 54 |

Varjyam and Amrit Kaal are computed for the nakshatra running at sunrise and the next one, and kept when they overlap the civil day (sunrise → next sunrise).

**Choghadiya:** 8 equal parts of the day and of the night. Lord → name: Sun Udveg, Moon Amrit, Mars Rog, Mercury Labh, Jupiter Shubh, Venus Char, Saturn Kaal. Day part *i* is ruled by weekday lord index (wd + 5i) mod 7; night part *i* by (wd + 4 + 4i) mod 7 (weekday order Sun = 0 … Sat = 6). Verified against the published Wednesday table (day Labh, Amrit, Kaal, Shubh, Rog, Udveg, Char, Labh; night Udveg, Shubh, Amrit, Char, Rog, Kaal, Labh, Udveg). Good: Amrit, Shubh, Labh; neutral: Char; avoid: Udveg, Rog, Kaal.

**Hora:** 12 equal day hours from sunrise and 12 night hours from sunset, in descending Chaldean order starting from the weekday lord (step +5 in weekday order); the night continues the sequence.

**Calendar frame:** Amanta month named by the solar sign at the new moon that starts it (month = sign at new moon + 1, Chaitra = 0). A lunar month with no sankranti (Sun in the same sidereal sign at both new moons) is **Adhika**, e.g. Adhika Jyeshtha, 17 May – 15 Jun 2026 (tested). Purnimanta month = next Amanta month during Krishna paksha. Vikram Samvat = Gregorian year + 57 from Chaitra Shukla Pratipada (year + 56 for Magha–Phalguna dates in Jan–Apr); Shaka = VS − 135. Ritu = ⌊month/2⌋ (Vasanta from Chaitra). Ayana by the Sun's sidereal longitude (Uttarayana from Makara).

## 7b. Festival and vrat calendar (`festivals.ts`)

North Indian **Smarta** conventions, place-specific.

1. Each Amanta month (Adhika months skipped for festivals) gets exact tithi start/end moments by solving for Sun–Moon elongation = 12° × n.
2. A festival is assigned the civil day on which the tithi **covers most of the required kaal window**:
   sunrise (point) · madhyahna = 3rd fifth of the day · aparahna = 4th fifth · pradosh = first 3 night muhurtas (night/5 after sunset) · nishita = 8th night muhurta · moonrise (point).
3. If the tithi touches no day's window: the day on which it prevails at sunrise; otherwise the day on which it begins (kshaya tithi).
4. **Bhadra (Vishti karana)**: Holika Dahan moves to the next evening when Vishti prevails at that night's nishita and Purnima is still running at the next sunrise (2026: Mar 3, Holi Mar 4; 2025: Mar 13, Holi Mar 14). Raksha Bandhan moves to the next day when Vishti covers the aparahna and Purnima lasts at least three muhurtas after the next sunrise (2026: Aug 28; 2025: Aug 9).

| Festival | Month · paksha · tithi | Kaal |
|---|---|---|
| Chaitra Navratri / Ugadi / Gudi Padwa | Chaitra S1 | sunrise |
| Ram Navami | Chaitra S9 | madhyahna |
| Mahavir Jayanti · Hanuman Jayanti | Chaitra S13 · S15 | sunrise |
| Akshaya Tritiya · Buddha Purnima | Vaishakha S3 · S15 | sunrise |
| Vat Savitri | Vaishakha K15 (Purnimanta Jyeshtha Amavasya) | sunrise |
| Guru Purnima | Ashadha S15 | sunrise |
| Hariyali Teej · Nag Panchami | Shravana S3 · S5 | sunrise |
| Raksha Bandhan | Shravana S15 | aparahna (+ Bhadra rule) |
| Krishna Janmashtami (Smarta) | Shravana K8 | nishita |
| Hartalika Teej · Ganesh Chaturthi · Anant Chaturdashi | Bhadrapada S3 · S4 (madhyahna) · S14 | as listed |
| Sarva Pitru Amavasya | Bhadrapada K15 | aparahna |
| Sharad Navratri · Durga Ashtami · Maha Navami | Ashwin S1 · S8 · S9 | sunrise |
| Dussehra | Ashwin S10 | aparahna |
| Sharad Purnima | Ashwin S15 | pradosh |
| Karva Chauth | Ashwin K4 | moonrise |
| Dhanteras · Narak Chaturdashi · Diwali | Ashwin K13 (pradosh) · K14 (sunrise) · K15 (pradosh) | as listed |
| Govardhan · Bhai Dooj · Chhath · Kartik Purnima | Kartika S1 · S2 (aparahna) · S6 · S15 | as listed |
| Vivah Panchami · Vasant Panchami | Margashirsha S5 · Magha S5 | sunrise |
| Maha Shivaratri | Magha K14 | nishita |
| Holika Dahan · Holi | Phalguna S15 · next day | pradosh (+ Bhadra rule) |
| Makar Sankranti (Lohri the day before) · Mesha Sankranti / Baisakhi | Sun's sidereal ingress; next day if after sunset | — |
| Onam | Shravana (Thiruvonam) nakshatra at sunrise while the Sun is in Simha | — |

**Monthly:** Ekadashi (S11, K11; Smarta: Ekadashi at sunrise; names by Amanta month; Padmini/Parama in an Adhika month), Pradosh (13th at pradosh), Sankashti (K4 at moonrise), Vinayaka Chaturthi (S4 at madhyahna), Masik Shivaratri (K14 at nishita), Purnima, Amavasya, every Sankranti.

**Parana (Ekadashi fast-breaking):** next day, after Hari Vasara (first quarter of Dwadashi) and sunrise, before Dwadashi ends; in the first fifth of the day when possible, otherwise between the 3rd and 4th fifths (madhyahna avoided).

**Checked against published 2025 and 2026 dates (tests):** Makar Sankranti Jan 14, Maha Shivaratri Feb 15, Holika Dahan Mar 3 / Holi Mar 4, Chaitra Navratri Mar 19, Raksha Bandhan Aug 28, Janmashtami Sep 4, Ganesh Chaturthi Sep 14, Sharad Navratri Oct 11, Dussehra Oct 20, Karva Chauth Oct 29, Diwali Nov 8 (2026); Holika Dahan Mar 13, Holi Mar 14, Raksha Bandhan Aug 9, Karva Chauth Oct 10, Diwali Oct 20 (2025).

**Not modelled yet:** Vaishnava (Dashami-viddha) Ekadashi, ISKCON Janmashtami, regional (Bengali, Tamil, Malayalam solar, Gujarati Kartikadi) calendars, Udaya-tithi variants some almanacs use for Janmashtami.

## 7c. Muhurta finder (`muhurta.ts`)

Score starts at 50 and is clamped to 0–100 (≥ 80 excellent, ≥ 65 good, ≥ 50 fair).

| Factor | Effect |
|---|---|
| Amavasya | −40 |
| Rikta tithi (4, 9, 14) | −25; other tithis +12 |
| Late Krishna paksha (K11–K15), marriage only | −8 |
| Weekday in the activity's list | +12, else −10 |
| Nakshatra (at sunrise, or the next if the sunrise one ends within 3 h) in the activity's list | +25, else −12 (−25 for marriage) |
| Yoga: Vishkambha, Atiganda, Shula, Ganda, Vyaghata, Vajra, Parigha | −12; Vyatipata, Vaidhriti −22 |
| Vishti karana at sunrise | −18 |
| Tarabala (if a birth chart is active) | favourable +8, challenging −14 |
| Chandrabala | Moon in 1, 3, 6, 7, 10, 11 from natal Moon +8; Chandrashtama (8th) −20 |
| Samskaras (marriage, griha pravesh, naming, mundan): Adhika maas −40, Kharmas (Sun in Dhanu or Meena) −35, Chaturmas (Ashadha S11 → Kartika S11) −25 (−40 marriage) | |
| Marriage: Venus combust (10°, 8° retrograde) or Jupiter combust (11°) | −40 each |
| No clean daytime window | −10 |

Activity tables (1-based nakshatras; weekdays): Marriage 4, 5, 10, 12, 13, 15, 17, 19, 21, 26, 27; Mon, Wed, Thu, Fri · Griha pravesh 4, 5, 12, 14, 17, 21, 26, 27 · Vehicle 1, 5, 7, 8, 13, 14, 15, 17, 22, 23, 24, 27 · Property 5, 7, 8, 12, 13, 16, 17, 19, 21, 26, 27; Mon, Thu, Fri · Business 1, 4, 8, 12, 13, 14, 17, 21, 22, 26, 27 · Travel 1, 5, 7, 8, 13, 17, 22, 23, 27 · Naming 1, 4, 5, 7, 8, 12, 13, 14, 15, 17, 21, 22, 23, 24, 26, 27 · Mundan 1, 5, 7, 8, 13, 14, 15, 18, 22, 23, 24, 27 · Education 1, 5, 7, 8, 13, 14, 15, 22, 23, 24, 27; Sun, Wed, Thu, Fri.

**Windows:** daytime Amrit, Shubh and Labh Choghadiyas (plus Char for travel and vehicles), minus Rahu Kaal, Yamaganda, Gulika, Durmuhurta and Varjyam; at least 24 minutes; Abhijit flagged when inside (not on Wednesdays). Lagna shuddhi is **not** applied yet; the UI asks people to confirm wedding and griha pravesh times with an astrologer.

## 7d. Baby names (`packages/core/src/names.ts`)

Namakshar syllable table, nakshatra pada 1–4 (Ashwini → Revati): Chu Che Cho La · Li Lu Le Lo · A I U E · O Va Vi Vu · Ve Vo Ka Ki · Ku Gha Nga Chha · Ke Ko Ha Hi · Hu He Ho Da · Di Du De Do · Ma Mi Mu Me · Mo Ta Ti Tu (retroflex) · Te To Pa Pi · Pu Sha Na Tha · Pe Po Ra Ri · Ru Re Ro Ta · Ti Tu Te To · Na Ni Nu Ne · No Ya Yi Yu · Ye Yo Bha Bhi · Bhu Dha Pha Dha · Bhe Bho Ja Ji · Khi Khu Khe Kho · Ga Gi Gu Ge · Go Sa Si Su · Se So Da Di · Du Tha Jha Nya · De Do Cha Chi. Matching is on the Devanagari opening syllable: short and long vowels are treated alike, the inherent "a" equals "aa", conjuncts take the vowel after them, श counts as ष, and a bare consonant syllable (घ, छ, ष …) matches the whole consonant group. The curated list has 180 names with meanings; meanings need a native reviewer.

## 8. Ashtakoota (North Indian, 36 points)

Roles (bride/groom) are user-assigned and explained because Varna, Vashya, Gana and Graha Maitri are asymmetric.

- **Varna (1):** water Brahmin > fire Kshatriya > earth Vaishya > air Shudra; 1 if groom ≥ bride.
- **Vashya (2):** groups by Moon sign (Sagittarius and Capricorn split at 15°); table rows groom, columns bride: Chatushpada [2,1,1,0.5,1], Manava [1,2,0.5,0,1], Jalachara [1,0.5,2,1,1], Vanachara [0.5,0,1,2,0], Keeta [1,1,1,0,2].
- **Tara (3):** count both directions; remainders 3, 5, 7 (mod 9) unfavourable; 1.5 per favourable direction.
- **Yoni (4):** 14 animals by nakshatra; symmetric 14×14 table (see `matching.ts`, tested for symmetry).
- **Graha Maitri (5):** natural relationship of sign lords: 5 same/mutual friends, 4 friend+neutral, 3 neutral, 1 friend+enemy, 0.5 neutral+enemy, 0 mutual enemies.
- **Gana (6):** rows groom, columns bride: Deva [6,6,1], Manushya [5,6,0], Rakshasa [1,0,6].
- **Bhakoot (7):** 0 for 2/12, 5/9, 6/8 relationships, else 7.
- **Nadi (8):** 0 if same nadi.
- **Exceptions reported, not added back:** Nadi (same nakshatra different pada; same sign different nakshatra; same nakshatra different sign); Bhakoot (same sign lord; mutually friendly lords). Mangal dosha shown for both, with a balancing note when both have it.

**Review needed:** Vashya and Yoni tables vary between published sources; confirm the exact version with reviewers and record it here.

## 8a. Deeper natal techniques (`depth.ts`, `annual.ts`)

**Ashtakavarga (BPHS):** bindu houses counted from each contributor (Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn, Lagna):

| Planet's BAV | Sun | Moon | Mars | Mercury | Jupiter | Venus | Saturn | Lagna | Total |
|---|---|---|---|---|---|---|---|---|---|
| Sun | 1,2,4,7,8,9,10,11 | 3,6,10,11 | 1,2,4,7,8,9,10,11 | 3,5,6,9,10,11,12 | 5,6,9,11 | 6,7,12 | 1,2,4,7,8,9,10,11 | 3,4,6,10,11,12 | 48 |
| Moon | 3,6,7,8,10,11 | 1,3,6,7,10,11 | 2,3,5,6,9,10,11 | 1,3,4,5,7,8,10,11 | 1,4,7,8,10,11,12 | 3,4,5,7,9,10,11 | 3,5,6,11 | 3,6,10,11 | 49 |
| Mars | 3,5,6,10,11 | 3,6,11 | 1,2,4,7,8,10,11 | 3,5,6,11 | 6,10,11,12 | 6,8,11,12 | 1,4,7,8,9,10,11 | 1,3,6,10,11 | 39 |
| Mercury | 5,6,9,11,12 | 2,4,6,8,10,11 | 1,2,4,7,8,9,10,11 | 1,3,5,6,9,10,11,12 | 6,8,11,12 | 1,2,3,4,5,8,9,11 | 1,2,4,7,8,9,10,11 | 1,2,4,6,8,10,11 | 54 |
| Jupiter | 1,2,3,4,7,8,9,10,11 | 2,5,7,9,11 | 1,2,4,7,8,10,11 | 1,2,4,5,6,9,10,11 | 1,2,3,4,7,8,10,11 | 2,5,6,9,10,11 | 3,5,6,12 | 1,2,4,5,6,7,9,10,11 | 56 |
| Venus | 8,11,12 | 1,2,3,4,5,8,9,11,12 | 3,5,6,9,11,12 | 3,5,6,9,11 | 5,8,9,10,11 | 1,2,3,4,5,8,9,10,11 | 3,4,5,8,9,10,11 | 1,2,3,4,5,8,9,11 | 52 |
| Saturn | 1,2,4,7,8,10,11 | 3,6,11 | 3,5,6,10,11,12 | 6,8,9,10,11,12 | 5,6,11,12 | 6,11,12 | 3,5,6,11 | 1,3,4,6,10,11 | 39 |

SAV = 337 (tested for every chart). Without a birth time the Moon stands in for the Lagna and the result is flagged. Transit strength = the transiting planet's own BAV bindus in the sign it occupies (≥ 5 supportive, 4 average, ≤ 3 testing). Kakshya and Shodhana (reductions) are not applied yet.

**Yogini dasha:** Mangala (Moon, 1 y), Pingala (Sun, 2), Dhanya (Jupiter, 3), Bhramari (Mars, 4), Bhadrika (Mercury, 5), Ulka (Saturn, 6), Siddha (Venus, 7), Sankata (Rahu, 8); 36-year cycle. Starting Yogini = (nakshatra number + 3) mod 8 (1 = Mangala, 0 = Sankata); balance = unelapsed fraction of the birth nakshatra. Antardashas start with the mahadasha's Yogini, proportional to years/36.

**Jaimini:** chara karakas by degree within the sign, highest first. 7-karaka scheme (Sun–Saturn): AK, AmK, BK, MK, PK, GK, DK. 8-karaka scheme adds Rahu (30° − its degree) and PiK after MK. Karakamsha = D9 sign of the AK. Arudha pada of a house = as many signs beyond its lord as the lord is from the house; if that falls in the house itself or its 7th, take the 10th from there. Scorpio and Aquarius use Mars and Saturn (co-lords Ketu and Rahu not yet considered).

**Gulika and Mandi:** the day (or night) is split into 8 parts. Day parts are ruled from the weekday lord in weekday order; night parts from the lord of the fifth weekday. Gulika = ascendant at the **start** of Saturn's part; Mandi = ascendant at its **middle** (conventions differ; documented choice). The Vedic day starts at sunrise. **Bhrigu Bindu** = midpoint of Rahu → Moon (shorter arc from Rahu).

**Varshaphal (Tajika):** solar return = moment the Sun's sidereal longitude equals its natal value (secant solve, < 0.01° tested), cast for the birthplace (option to pass the current residence). Muntha = natal Lagna sign + completed years. Mudda dasha = Vimshottari proportions over 360 days in the order Sun, Moon, Mars, Rahu, Jupiter, Saturn, Mercury, Ketu, Venus; first lord = (birth nakshatra number + completed years − 2) mod 9 (1 = Sun … 0 = Venus); the first period is given in full. Year lord (Panchadhikari), Sahams and Tajika yogas are not yet implemented.

## 8b. Porutham and Papasamya (`porutham.ts`)

Counted from the bride's nakshatra (or sign) to the groom's, n = 1–27.

| Porutham | Good when |
|---|---|
| Dina | n mod 9 ∈ {2, 4, 6, 8, 0} |
| Gana | same gana (good); Deva with Manushya (average); Rakshasa with another (poor) |
| Mahendra | n ∈ {4, 7, 10, 13, 16, 19, 22, 25} |
| Stree Deergha | n ≥ 13 (good), 7–12 (average) |
| Yoni | Ashtakoota yoni score 3–4 good, 2 average, 0–1 poor |
| Rasi | sign count 7 (best), 9, 10, 11, or same sign with different nakshatras; 1 with the same nakshatra is average |
| Rasi Adhipathi | same lord or mutual friends (good); any enemy (poor) |
| Vasya | Mesha: Simha, Vrishchika · Vrishabha: Karka, Tula · Mithuna: Kanya · Karka: Vrishchika, Dhanu · Simha: Tula · Kanya: Mithuna, Meena · Tula: Makara, Kanya · Vrishchika: Karka · Dhanu: Meena · Makara: Mesha, Kumbha · Kumbha: Mesha · Meena: Makara (either direction) |
| **Rajju** (essential) | different rajju; nakshatra position mod 9 → Paada, Kati, Nabhi, Kanta, Siro, Kanta, Nabhi, Kati, Paada |
| **Vedha** (essential) | not a vedha pair: 1–18, 2–17, 3–16, 4–15, 6–22, 7–21, 8–20, 9–19, 10–27, 11–26, 12–25, 13–24, and Mrigashira–Chitra–Dhanishta mutually |

**Papasamya:** one point for each of Mars, Saturn, Sun, Rahu and Ketu in the 1st, 2nd, 4th, 7th, 8th or 12th from Lagna, Moon and Venus. Balanced when the groom's total ≥ the bride's. Weighted variants (by planet or reference) are not applied; the detail is shown so a reviewer can apply their own.

**Review needed (sections 7a–8b):** Varjyam/Amrit ghati tables, Durmuhurta table, festival kaal choices, muhurta nakshatra lists and weights, Vasya table, Papasamya weighting, Gulika/Mandi convention, Mudda dasha balance, and the name list.

## 9. Validation

`packages/engine/test` (73 tests) and `packages/core` (8 tests):
- 80 Swiss Ephemeris (Moshier, SIDM_LAHIRI) reference charts, 1900–2050, 30 in India. Worst-case error: Sun 0.025′, Moon 0.163′, Mars 0.119′, Mercury 0.157′, Jupiter 0.156′, Venus 0.177′, Saturn 0.205′, mean Rahu 0.002′, true Rahu 0.545′, ascendant 0.001′, ayanamsha 0.00″.
- Time zones: IST, Indian war time 1943 (+6:30), US DST gap and overlap, manual offset.
- Dasha arithmetic, nesting and current-period lookup; varga rules at boundaries; matching tables (symmetry, bounds, classical gana/nadi lists); yoga evidence; Sade Sati duration; Panchang sanity for Delhi.
- Day windows (weekday parts, Brahma muhurta), Choghadiya and Hora sequences, Adhika Jyeshtha 2026, Vikram Samvat 2083; 17 published festival dates for 2025–2026; Ekadashi parana windows; Ashtakavarga totals (48/49/39/54/56/52/39 = 337); Yogini start and 36-year cycle; arudha exceptions; solar return precision; Rajju and Vedha; Chaturmas bar on marriage; Namakshar syllables and name matching.
- Manual cross-check in the app: sample chart (15 Aug 1990, 06:30 IST, New Delhi) matches Swiss Ephemeris for Lagna (Leo), Moon (Taurus, Rohini pada 2) and Sun (Cancer); a sample match scored 12/36 and was verified koota by koota by hand.

**Still to do:** astrologer-verified case library (≥50 charts with known Lagna/dasha), Panchang comparison against a published almanac for a full year, edge cases near sign/nakshatra boundaries (show a "near boundary" note when within 2′).

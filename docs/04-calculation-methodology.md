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

## 9. Validation

`packages/engine/test` (34 tests):
- 80 Swiss Ephemeris (Moshier, SIDM_LAHIRI) reference charts, 1900–2050, 30 in India. Worst-case error: Sun 0.025′, Moon 0.163′, Mars 0.119′, Mercury 0.157′, Jupiter 0.156′, Venus 0.177′, Saturn 0.205′, mean Rahu 0.002′, true Rahu 0.545′, ascendant 0.001′, ayanamsha 0.00″.
- Time zones: IST, Indian war time 1943 (+6:30), US DST gap and overlap, manual offset.
- Dasha arithmetic, nesting and current-period lookup; varga rules at boundaries; matching tables (symmetry, bounds, classical gana/nadi lists); yoga evidence; Sade Sati duration; Panchang sanity for Delhi.
- Manual cross-check in the app: sample chart (15 Aug 1990, 06:30 IST, New Delhi) matches Swiss Ephemeris for Lagna (Leo), Moon (Taurus, Rohini pada 2) and Sun (Cancer); a sample match scored 12/36 and was verified koota by koota by hand.

**Still to do:** astrologer-verified case library (≥50 charts with known Lagna/dasha), Panchang comparison against a published almanac for a full year, edge cases near sign/nakshatra boundaries (show a "near boundary" note when within 2′).

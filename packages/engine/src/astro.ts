/**
 * Astronomical core. Geocentric apparent positions come from Astronomy Engine
 * (MIT licence; VSOP87 + NOVAS-derived, about ±1 arcminute). Sidereal conversion,
 * lunar nodes and the ascendant are computed here with published formulas.
 */
import * as A from "astronomy-engine";
import type { PlanetId } from "./constants";

export type Ayanamsha = "lahiri" | "raman" | "krishnamurti";
export type NodeType = "mean" | "true";

/**
 * Ayanamsha value at J2000.0 (TT). Calibrated so that, combined with the IAU 2006
 * general precession below, results match Swiss Ephemeris SIDM_* modes to 0.00″
 * over 1850–2100 (see test/ayanamsha.test.ts).
 */
const AYANAMSHA_J2000: Record<Ayanamsha, number> = {
  lahiri: 23.8570923,
  raman: 22.410791,
  krishnamurti: 23.76024,
};

export const AYANAMSHA_LABEL: Record<Ayanamsha, string> = {
  lahiri: "Lahiri (Chitrapaksha)",
  raman: "B. V. Raman",
  krishnamurti: "Krishnamurti (KP)",
};

export const norm360 = (x: number): number => ((x % 360) + 360) % 360;
const RAD = Math.PI / 180;

/** Julian centuries of TT since J2000.0. */
export function centuriesTT(t: A.AstroTime): number {
  return t.tt / 36525;
}

/** General precession in longitude, IAU 2006 (arcseconds). */
function precessionArcsec(T: number): number {
  return 5028.796195 * T + 1.1054348 * T ** 2 + 0.00007964 * T ** 3 - 0.000023857 * T ** 4;
}

/** Mean ayanamsha (no nutation), degrees. */
export function meanAyanamsha(t: A.AstroTime, kind: Ayanamsha): number {
  return AYANAMSHA_J2000[kind] + precessionArcsec(centuriesTT(t)) / 3600;
}

/** Nutation in longitude, degrees (IAU 2000B via Astronomy Engine). */
export function nutationLongitude(t: A.AstroTime): number {
  return A.e_tilt(t).dpsi / 3600;
}

/**
 * Ayanamsha applied to true-equinox positions. Matches Swiss Ephemeris, which
 * subtracts mean ayanamsha + nutation from apparent tropical longitudes.
 */
export function trueAyanamsha(t: A.AstroTime, kind: Ayanamsha): number {
  return meanAyanamsha(t, kind) + nutationLongitude(t);
}

const BODY: Record<Exclude<PlanetId, "rahu" | "ketu">, A.Body> = {
  sun: A.Body.Sun,
  moon: A.Body.Moon,
  mars: A.Body.Mars,
  mercury: A.Body.Mercury,
  jupiter: A.Body.Jupiter,
  venus: A.Body.Venus,
  saturn: A.Body.Saturn,
};

/** Apparent geocentric tropical longitude (true equinox of date), degrees. */
export function tropicalLongitude(body: Exclude<PlanetId, "rahu" | "ketu">, t: A.AstroTime): number {
  const v = A.GeoVector(BODY[body], t, true);
  return norm360(A.Ecliptic(v).elon);
}

/**
 * Lunar node (Rahu) tropical longitude relative to the true equinox of date.
 * Mean node: Meeus, Astronomical Algorithms, eq. 47.7.
 * True node: the osculating node, from the Moon's geocentric position and
 * velocity rotated into the true ecliptic of date (the same definition Swiss
 * Ephemeris uses for SE_TRUE_NODE).
 */
export function nodeLongitude(t: A.AstroTime, type: NodeType): number {
  if (type === "true") {
    const s = A.RotateState(A.Rotation_EQJ_ECT(t), A.GeoMoonState(t));
    const hx = s.y * s.vz - s.z * s.vy;
    const hy = s.z * s.vx - s.x * s.vz;
    return norm360(Math.atan2(hx, -hy) / RAD);
  }
  const T = centuriesTT(t);
  const omega = 125.0445479 - 1934.1362891 * T + 0.0020754 * T ** 2 + T ** 3 / 467441 - T ** 4 / 60616000;
  return norm360(omega + nutationLongitude(t));
}

function bodyLongitude(id: PlanetId, t: A.AstroTime, node: NodeType): number {
  if (id === "rahu") return nodeLongitude(t, node);
  if (id === "ketu") return norm360(nodeLongitude(t, node) + 180);
  return tropicalLongitude(id, t);
}

export interface RawPosition {
  id: PlanetId;
  tropical: number;
  sidereal: number;
  /** Degrees per day (sidereal frame); negative means retrograde. */
  speed: number;
}

export function planetPositions(
  utc: Date,
  ayanamsha: Ayanamsha,
  node: NodeType,
  ids: readonly PlanetId[],
): { positions: RawPosition[]; ayanamshaValue: number } {
  const t = A.MakeTime(utc);
  const ay = trueAyanamsha(t, ayanamsha);
  const tPrev = A.MakeTime(new Date(utc.getTime() - 43200000));
  const tNext = A.MakeTime(new Date(utc.getTime() + 43200000));
  const positions = ids.map((id) => {
    const tropical = bodyLongitude(id, t, node);
    const a = bodyLongitude(id, tPrev, node) - trueAyanamsha(tPrev, ayanamsha);
    const b = bodyLongitude(id, tNext, node) - trueAyanamsha(tNext, ayanamsha);
    let speed = norm360(b - a);
    if (speed > 180) speed -= 360;
    return { id, tropical, sidereal: norm360(tropical - ay), speed };
  });
  return { positions, ayanamshaValue: ay };
}

/** Tropical ascendant and MC (true equinox), degrees. */
export function ascendantAndMc(utc: Date, latitude: number, longitude: number): { asc: number; mc: number; ramc: number } {
  const t = A.MakeTime(utc);
  const gast = A.SiderealTime(t); // hours
  const ramc = norm360(gast * 15 + longitude);
  const eps = A.e_tilt(t).tobl * RAD;
  const th = ramc * RAD;
  const phi = latitude * RAD;
  const asc = norm360(Math.atan2(Math.cos(th), -(Math.sin(th) * Math.cos(eps) + Math.tan(phi) * Math.sin(eps))) / RAD);
  const mc = norm360(Math.atan2(Math.sin(th), Math.cos(th) * Math.cos(eps)) / RAD);
  return { asc, mc, ramc };
}

export function siderealAscendant(utc: Date, latitude: number, longitude: number, ayanamsha: Ayanamsha): number {
  const t = A.MakeTime(utc);
  return norm360(ascendantAndMc(utc, latitude, longitude).asc - trueAyanamsha(t, ayanamsha));
}

/** Sunrise or sunset after `start` for an observer (upper limb, standard refraction). */
export function searchSunEvent(
  kind: "rise" | "set",
  start: Date,
  latitude: number,
  longitude: number,
): Date | null {
  const observer = new A.Observer(latitude, longitude, 0);
  const r = A.SearchRiseSet(A.Body.Sun, observer, kind === "rise" ? +1 : -1, A.MakeTime(start), 1.2);
  return r ? r.date : null;
}

export function searchMoonEvent(kind: "rise" | "set", start: Date, latitude: number, longitude: number): Date | null {
  const observer = new A.Observer(latitude, longitude, 0);
  const r = A.SearchRiseSet(A.Body.Moon, observer, kind === "rise" ? +1 : -1, A.MakeTime(start), 1.2);
  return r ? r.date : null;
}

export { A as Astronomy };

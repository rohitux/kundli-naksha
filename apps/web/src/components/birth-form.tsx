"use client";

import { formatOffset, localToUtc, parseDate, parseTime, type TimeAccuracy } from "@naksha/engine";
import { MapPin, X } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { PlaceResult } from "@/app/api/places/route";
import { countryName } from "@/lib/format";
import { type MessageKey, translate, useT } from "@/lib/i18n";
import { uid } from "@/lib/store";
import { useNow } from "@/lib/use-now";
import type { Profile, Relation } from "@/lib/types";
import { DateField, TimeField } from "./ui/date-time";
import { Button, Checkbox, cx, Field, Input, inputClass, Segmented, Select } from "./ui/primitives";

export interface ChosenPlace {
  name: string;
  detail: string;
  latitude: number;
  longitude: number;
  timeZone: string;
}

export function PlaceCombobox({ id, value, onChange, invalid, locale: forced }: { id?: string; value: ChosenPlace | null; onChange: (p: ChosenPlace | null) => void; invalid?: boolean; locale?: "en" | "hi" }) {
  const app = useT();
  const locale = forced ?? app.locale;
  const t = (key: MessageKey) => translate(locale, key);
  const [q, setQ] = useState("");
  const [results, setResults] = useState<PlaceResult[]>([]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [loading, setLoading] = useState(false);
  const listId = useId();
  const autoId = useId();
  const inputId = id ?? autoId;
  const reqId = useRef(0);

  useEffect(() => {
    if (q.trim().length < 2) return;
    const id = ++reqId.current;
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/places?q=${encodeURIComponent(q)}`);
        const json = (await res.json()) as { results: PlaceResult[] };
        if (id === reqId.current) {
          setResults(json.results);
          setActive(0);
          setOpen(true);
        }
      } catch {
        if (id === reqId.current) setResults([]);
      } finally {
        if (id === reqId.current) setLoading(false);
      }
    }, 140);
    return () => clearTimeout(timer);
  }, [q]);

  const visible = q.trim().length >= 2 ? results : [];
  const choose = (r: PlaceResult) => {
    const name = locale === "hi" && r.hindiName ? r.hindiName : r.name;
    onChange({
      name,
      detail: [r.admin1, countryName(r.country, locale)].filter(Boolean).join(", "),
      latitude: r.latitude,
      longitude: r.longitude,
      timeZone: r.timeZone,
    });
    setQ("");
    setOpen(false);
  };

  if (value) {
    return (
      <div className="flex items-center gap-3 rounded-[18px] bg-card-2 p-2 pe-2.5">
        <span className="grid size-10 shrink-0 place-items-center rounded-[14px] bg-rose/15 text-rose">
          <MapPin className="size-5" strokeWidth={2} aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold">{value.name}</p>
          <p className="truncate text-caption text-ink-3 tnum">
            {value.detail ? `${value.detail}, ` : ""}
            {Math.abs(value.latitude).toFixed(2)}°{value.latitude >= 0 ? "N" : "S"} {Math.abs(value.longitude).toFixed(2)}°{value.longitude >= 0 ? "E" : "W"}
          </p>
        </div>
        <button type="button" onClick={() => onChange(null)} className="pressable grid size-9 place-items-center rounded-full text-ink-3 hover:bg-hover hover:text-ink" aria-label="Change place">
          <X className="size-4" strokeWidth={2.2} />
        </button>
      </div>
    );
  }

  return (
    <div className="relative">
      <input
        id={inputId}
        role="combobox"
        aria-expanded={open && visible.length > 0}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-invalid={invalid || undefined}
        aria-activedescendant={open && visible[active] ? `${listId}-${active}` : undefined}
        autoComplete="off"
        className={inputClass}
        placeholder={t("birth.placePlaceholder")}
        value={q}
        onChange={(e) => setQ(e.target.value)}
        onFocus={() => visible.length && setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 120)}
        onKeyDown={(e) => {
          if (!open || !visible.length) return;
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setActive((a) => Math.min(visible.length - 1, a + 1));
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActive((a) => Math.max(0, a - 1));
          } else if (e.key === "Enter") {
            e.preventDefault();
            choose(visible[active]!);
          } else if (e.key === "Escape") setOpen(false);
        }}
      />
      {loading ? <span className="absolute end-3.5 top-1/2 size-2 -translate-y-1/2 rounded-full bg-violet motion-safe:animate-pulse" aria-hidden /> : null}
      {open && q.trim().length >= 2 ? (
        <ul id={listId} role="listbox" className="overscroll-contain glass-strong absolute inset-x-0 z-40 mt-2 max-h-80 overflow-y-auto rounded-[22px] p-1.5">
          {visible.length === 0 && !loading ? <li className="px-3.5 py-3 text-body-sm text-ink-2">{t("birth.noPlaces")}</li> : null}
          {visible.map((r, i) => (
            <li
              key={`${r.name}-${r.latitude}-${r.longitude}`}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === active}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => choose(r)}
              onMouseEnter={() => setActive(i)}
              className={cx("flex cursor-pointer items-baseline justify-between gap-3 rounded-[16px] px-3.5 py-3", i === active && "bg-hover")}
            >
              <span className="min-w-0">
                <span className="font-semibold">{r.name}</span>
                {r.hindiName ? <span className="ms-2 text-ink-3">{r.hindiName}</span> : null}
                <span className="block truncate text-caption text-ink-3">{[r.admin1, countryName(r.country, locale)].filter(Boolean).join(", ")}</span>
              </span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

const TIME_ZONES: string[] = (() => {
  try {
    return (Intl as unknown as { supportedValuesOf: (k: string) => string[] }).supportedValuesOf("timeZone");
  } catch {
    return ["Asia/Kolkata", "UTC"];
  }
})();

export function BirthForm({
  initial,
  mode,
  onSubmit,
  submitLabel,
  askRelation = true,
}: {
  initial?: Profile | null;
  mode: "self" | "other";
  onSubmit: (p: Profile) => void;
  submitLabel?: string;
  askRelation?: boolean;
}) {
  const { t, locale } = useT();
  const now = useNow();
  const [name, setName] = useState(initial?.name ?? "");
  const [date, setDate] = useState(initial?.birth.date ?? "");
  const [time, setTime] = useState(initial?.birth.time?.slice(0, 5) ?? "");
  const [accuracy, setAccuracy] = useState<TimeAccuracy>(initial?.birth.timeAccuracy ?? "exact");
  const [windowMin, setWindowMin] = useState(String(initial?.birth.approxWindowMinutes ?? 30));
  const [place, setPlace] = useState<ChosenPlace | null>(
    initial
      ? {
          name: initial.birth.placeName ?? "",
          detail: "",
          latitude: initial.birth.latitude,
          longitude: initial.birth.longitude,
          timeZone: initial.birth.timeZone,
        }
      : null,
  );
  const [manualCoords, setManualCoords] = useState(false);
  const [lat, setLat] = useState("");
  const [lon, setLon] = useState("");
  const [tz, setTz] = useState("Asia/Kolkata");
  const [useOffset, setUseOffset] = useState(initial?.birth.utcOffsetOverrideMinutes != null);
  const [offsetH, setOffsetH] = useState(initial?.birth.utcOffsetOverrideMinutes != null ? String(initial.birth.utcOffsetOverrideMinutes / 60) : "5.5");
  const [relation, setRelation] = useState<Relation>(initial?.relation ?? (mode === "self" ? "self" : "partner"));
  const [gender, setGender] = useState<Profile["gender"]>(initial?.gender ?? null);
  const [consent, setConsent] = useState(initial?.consentConfirmed ?? false);
  const [submitted, setSubmitted] = useState(false);

  const effectivePlace: ChosenPlace | null = useMemo(
    () =>
      manualCoords
        ? Number.isFinite(parseFloat(lat)) && Number.isFinite(parseFloat(lon))
          ? { name: `${parseFloat(lat).toFixed(3)}, ${parseFloat(lon).toFixed(3)}`, detail: "", latitude: parseFloat(lat), longitude: parseFloat(lon), timeZone: tz }
          : null
        : place,
    [manualCoords, lat, lon, tz, place],
  );

  // Live preview of the clock offset in force at the birth moment
  const offsetPreview = useMemo(() => {
    if (!effectivePlace || !date) return null;
    try {
      const d = parseDate(date);
      const tm = parseTime(time && accuracy !== "unknown" ? time : "12:00");
      const r = localToUtc({ ...d, ...tm }, effectivePlace.timeZone, useOffset ? parseFloat(offsetH) * 60 : null);
      return r;
    } catch {
      return null;
    }
  }, [effectivePlace, date, time, accuracy, useOffset, offsetH]);

  const isOther = mode === "other" && relation !== "self";

  function validate() {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = t("birth.errors.name");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) e.date = t("birth.errors.date");
    else if (now && new Date(date + "T00:00:00Z").getTime() > now.getTime()) e.date = t("birth.errors.future");
    if (accuracy !== "unknown" && !/^\d{2}:\d{2}$/.test(time)) e.time = t("birth.errors.time");
    if (manualCoords) {
      const la = parseFloat(lat);
      const lo = parseFloat(lon);
      if (!Number.isFinite(la) || Math.abs(la) > 66) e.lat = t("birth.errors.latitude");
      if (!Number.isFinite(lo) || Math.abs(lo) > 180) e.lon = t("birth.errors.longitude");
    } else if (!place) e.place = t("birth.errors.place");
    if (isOther && !consent) e.consent = t("birth.errors.consent");
    return e;
  }

  const errors: Record<string, string> = submitted ? validate() : {};

  function submit(ev: React.FormEvent) {
    ev.preventDefault();
    setSubmitted(true);
    const e = validate();
    if (Object.keys(e).length) {
      requestAnimationFrame(() => document.querySelector<HTMLElement>("[aria-invalid=true]")?.focus());
      return;
    }
    const p = effectivePlace!;
    const now = new Date().toISOString();
    onSubmit({
      id: initial?.id ?? uid(),
      name: name.trim(),
      relation: mode === "self" ? "self" : relation,
      gender,
      birth: {
        date,
        time: accuracy === "unknown" ? null : `${time}:00`,
        timeAccuracy: accuracy,
        approxWindowMinutes: accuracy === "approximate" ? Number(windowMin) : undefined,
        latitude: p.latitude,
        longitude: p.longitude,
        timeZone: p.timeZone,
        placeName: p.detail ? `${p.name}, ${p.detail}` : p.name,
        utcOffsetOverrideMinutes: useOffset ? Math.round(parseFloat(offsetH) * 60) : null,
      },
      consentConfirmed: mode === "self" ? true : consent,
      source: initial?.source ?? "entered",
      uploadId: initial?.uploadId,
      createdAt: initial?.createdAt ?? now,
      updatedAt: now,
    });
  }

  return (
    <form onSubmit={submit} noValidate className="@container flex flex-col gap-6">
      <Field label={t("birth.name")} htmlFor="bf-name" error={errors.name}>
        <Input id="bf-name" value={name} onChange={(e) => setName(e.target.value)} placeholder={t("birth.namePlaceholder")} autoComplete="name" aria-invalid={!!errors.name || undefined} />
      </Field>

      {mode === "other" && askRelation ? (
        <Field label={t("birth.relation")} htmlFor="bf-rel">
          <Select id="bf-rel" value={relation} onChange={(e) => setRelation(e.target.value as Relation)}>
            {(["partner", "child", "parent", "sibling", "family", "friend"] as const).map((r) => (
              <option key={r} value={r}>
                {t(`relation.${r}`)}
              </option>
            ))}
          </Select>
        </Field>
      ) : null}

      <div className="grid gap-6 @lg:grid-cols-2">
        <Field label={t("birth.date")} htmlFor="bf-date" error={errors.date}>
          <DateField id="bf-date" value={date} max={now ? now.toISOString().slice(0, 10) : undefined} min="1800-01-01" onChange={setDate} invalid={!!errors.date} locale={locale === "hi" ? "hi" : "en"} label={t("birth.date")} />
        </Field>
        <Field label={t("birth.time")} htmlFor="bf-time" error={errors.time}>
          <TimeField id="bf-time" value={accuracy === "unknown" ? "" : time} disabled={accuracy === "unknown"} onChange={setTime} invalid={!!errors.time} locale={locale === "hi" ? "hi" : "en"} label={t("birth.time")} />
        </Field>
      </div>

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-2 text-body-sm font-semibold">{t("birth.accuracy")}</legend>
        <div className="grid gap-2 @xl:grid-cols-3" role="radiogroup">
          {(["exact", "approximate", "unknown"] as const).map((a) => (
            <label
              key={a}
              className={cx(
                "pressable relative flex cursor-pointer flex-col gap-0.5 rounded-[18px] px-4 py-3.5 transition-[background-color,box-shadow] duration-200 has-[:focus-visible]:shadow-[0_0_0_3px_var(--focus)]",
                accuracy === a ? "bg-card-3 shadow-[inset_0_0_0_1.5px_var(--violet)]" : "bg-card-2 hover:bg-card-3",
              )}
            >
              <span className="flex items-center gap-2.5">
                <input type="radio" name="accuracy" value={a} checked={accuracy === a} onChange={() => setAccuracy(a)} className="peer sr-only" />
                <span className={cx("grid size-5 shrink-0 place-items-center rounded-full border-2 transition-colors", accuracy === a ? "border-violet" : "border-line-2")} aria-hidden>
                  <span className={cx("size-2.5 rounded-full bg-violet transition-transform duration-200", accuracy === a ? "scale-100" : "scale-0")} />
                </span>
                <span className="font-semibold">{t(`birth.${a}`)}</span>
              </span>
              <span className="ps-[30px] text-caption text-ink-2">{t(`birth.${a}Hint`)}</span>
            </label>
          ))}
        </div>
        {accuracy === "approximate" ? (
          <div className="flex flex-wrap items-center gap-3 rounded-[18px] bg-card-2 px-4 py-3 text-body-sm">
            <label htmlFor="bf-window" className="text-ink-2">
              {t("birth.window")}
            </label>
            <Select id="bf-window" value={windowMin} onChange={(e) => setWindowMin(e.target.value)} className="h-10 w-32 rounded-full">
              {["10", "15", "30", "60", "120"].map((m) => (
                <option key={m} value={m}>
                  ±{m} {t("birth.minutes")}
                </option>
              ))}
            </Select>
            <p className="basis-full text-caption text-ink-2">{t("birth.approxExplain")}</p>
          </div>
        ) : null}
        {accuracy === "unknown" ? <p className="rounded-[18px] bg-sky/10 px-4 py-3 text-body-sm text-ink-2">{t("birth.unknownExplain")}</p> : null}
      </fieldset>

      <div className="flex flex-col gap-2">
        {!manualCoords ? (
          <Field label={t("birth.place")} error={errors.place} hint={place ? undefined : t("birth.placeHint")}>
            <PlaceCombobox value={place} onChange={setPlace} invalid={!!errors.place} />
          </Field>
        ) : (
          <div className="grid gap-4 @xl:grid-cols-3">
            <Field label={t("birth.latitude")} htmlFor="bf-lat" error={errors.lat}>
              <Input id="bf-lat" inputMode="decimal" value={lat} onChange={(e) => setLat(e.target.value)} placeholder="28.6139" aria-invalid={!!errors.lat || undefined} className="tnum" />
            </Field>
            <Field label={t("birth.longitude")} htmlFor="bf-lon" error={errors.lon}>
              <Input id="bf-lon" inputMode="decimal" value={lon} onChange={(e) => setLon(e.target.value)} placeholder="77.2090" aria-invalid={!!errors.lon || undefined} className="tnum" />
            </Field>
            <Field label={t("birth.timeZone")} htmlFor="bf-tz">
              <Select id="bf-tz" value={tz} onChange={(e) => setTz(e.target.value)}>
                {TIME_ZONES.map((z) => (
                  <option key={z} value={z}>
                    {z.replaceAll("_", " ")}
                  </option>
                ))}
              </Select>
            </Field>
          </div>
        )}
        <button type="button" onClick={() => setManualCoords((m) => !m)} className="pressable self-start rounded-full px-1 text-body-sm font-semibold text-violet hover:underline">
          {manualCoords ? t("birth.placePlaceholder") : t("birth.coordinates")}
        </button>
      </div>

      {offsetPreview ? (
        <div className="rounded-[18px] bg-card-2 px-4 py-3 text-body-sm">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-ink-2">{t("birth.timeZoneAt")}</span>
            <span className="font-semibold tnum">
              {effectivePlace?.timeZone.replaceAll("_", " ")}, {formatOffset(offsetPreview.offsetMinutes)}
            </span>
          </div>
          {offsetPreview.status === "ambiguous" ? <p className="mt-2 text-caption text-now">{t("birth.dst.ambiguous")}</p> : null}
          {offsetPreview.status === "nonexistent" ? <p className="mt-2 text-caption text-now">{t("birth.dst.nonexistent")}</p> : null}
          <details className="mt-2 text-caption text-ink-2" open={useOffset}>
            <summary className="cursor-pointer font-semibold select-none">{t("birth.offsetOverride")}</summary>
            <p className="mt-2">{t("birth.offsetOverrideHint")}</p>
            <div className="mt-2 flex items-center gap-3">
              <Checkbox label={t("birth.offsetOverride")} checked={useOffset} onChange={setUseOffset} />
              {useOffset ? (
                <Input aria-label="UTC offset in hours" inputMode="decimal" value={offsetH} onChange={(e) => setOffsetH(e.target.value)} className="h-10 w-24 tnum" />
              ) : null}
            </div>
          </details>
        </div>
      ) : null}

      <Field label={t("birth.gender")} hint={t("birth.genderWhy")} htmlFor="bf-gender">
        <Segmented
          label={t("birth.gender")}
          value={gender ?? "none"}
          onChange={(v) => setGender(v === "none" ? null : (v as Profile["gender"]))}
          className="flex-wrap"
          options={[
            { value: "female", label: t("birth.female") },
            { value: "male", label: t("birth.male") },
            { value: "other", label: t("birth.other") },
            { value: "none", label: t("birth.preferNot") },
          ]}
        />
      </Field>

      {isOther ? (
        <div>
          <Checkbox label={t("birth.consent")} checked={consent} onChange={setConsent} />
          {errors.consent ? <p role="alert" className="mt-2 text-caption text-rose">{errors.consent}</p> : null}
        </div>
      ) : (
        <p className="flex items-center gap-2 text-caption text-ink-3">{t("birth.consentSelf")}</p>
      )}

      <Button type="submit" size="lg" className="w-full @lg:w-auto @lg:self-start">
        {submitLabel ?? t("birth.create")}
      </Button>
    </form>
  );
}

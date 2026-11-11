import type { Profile, Relation } from "@naksha/core/types";
import { createPlaceIndex, type PlaceResult, type PlaceRow } from "@naksha/core/places";
import DateTimePicker, { DateTimePickerAndroid } from "@react-native-community/datetimepicker";
import { useEffect, useMemo, useState } from "react";
import { Platform, Pressable, TextInput, View } from "react-native";
import Animated from "react-native-reanimated";
import { useT } from "@/lib/i18n";
import { uid } from "@/lib/store";
import { alpha, font, radius, useTheme } from "@/theme";
import { Button, Icon, Segmented, T, tap } from "@/ui/kit";

let search: ((q: string) => PlaceResult[]) | null = null;
function searchPlaces(q: string) {
  if (!search) {
    // Loaded on first use so app start stays fast.
    const data = require("@/assets/data/places.json") as { rows: PlaceRow[] };
    search = createPlaceIndex(data.rows);
  }
  return search(q);
}

const pad = (n: number) => String(n).padStart(2, "0");

function Field({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) {
  const c = useTheme();
  return (
    <View style={{ gap: 8 }}>
      <T v="bodySm" weight="semibold">
        {label}
      </T>
      {children}
      {hint ? (
        <T v="caption" color={c.text3}>
          {hint}
        </T>
      ) : null}
    </View>
  );
}

export function useInputStyle() {
  const c = useTheme();
  return { height: 54, borderRadius: 18, backgroundColor: c.fill, paddingHorizontal: 16, color: c.text, fontFamily: font.regular, fontSize: 16 } as const;
}

type Place = { name: string; detail: string; latitude: number; longitude: number; timeZone: string };

export function PlaceSearch({ value, onChange, onActive }: { value: Place | null; onChange: (p: Place | null) => void; onActive?: () => void }) {
  const c = useTheme();
  const { t, locale } = useT();
  const input = useInputStyle();
  const [q, setQ] = useState("");
  const results = useMemo(() => (q.trim().length >= 2 ? searchPlaces(q) : []), [q]);
  useEffect(() => {
    if (results.length) onActive?.();
  }, [results.length]); // eslint-disable-line react-hooks/exhaustive-deps
  if (value) {
    return (
      <View style={{ flexDirection: "row", alignItems: "center", gap: 12, backgroundColor: c.fill, borderRadius: 18, padding: 8, paddingRight: 10 }}>
        <View style={{ width: 40, height: 40, borderRadius: 14, backgroundColor: alpha(c.rose, 0.16), alignItems: "center", justifyContent: "center" }}>
          <Icon name="pin" size={19} color={c.rose} />
        </View>
        <View style={{ flex: 1 }}>
          <T v="body" weight="semibold" numberOfLines={1}>
            {value.name}
          </T>
          <T v="caption" color={c.text3} numberOfLines={1}>
            {value.detail ? `${value.detail} · ` : ""}
            {Math.abs(value.latitude).toFixed(2)}°{value.latitude >= 0 ? "N" : "S"} {Math.abs(value.longitude).toFixed(2)}°{value.longitude >= 0 ? "E" : "W"}
          </T>
        </View>
        <Pressable accessibilityLabel="Change place" onPress={() => onChange(null)} hitSlop={10} style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: c.fill2, alignItems: "center", justifyContent: "center" }}>
          <Icon name="close" size={13} color={c.text2} weight="bold" />
        </Pressable>
      </View>
    );
  }
  return (
    <View>
      <TextInput value={q} onChangeText={setQ} onFocus={onActive} placeholder={t("birth.placePlaceholder")} placeholderTextColor={c.text3} autoCorrect={false} style={input} />
      {results.length ? (
        <Animated.View style={{ marginTop: 8, backgroundColor: c.card2, borderRadius: 20, padding: 6 }}>
          {results.slice(0, 6).map((r) => (
            <Pressable
              key={`${r.name}-${r.latitude}-${r.longitude}`}
              onPress={() => {
                tap();
                onChange({ name: r.name, detail: [r.admin1, r.country].filter(Boolean).join(", "), latitude: r.latitude, longitude: r.longitude, timeZone: r.timeZone });
                setQ("");
              }}
              style={({ pressed }) => ({ paddingHorizontal: 12, paddingVertical: 10, borderRadius: 14, backgroundColor: pressed ? c.fill2 : "transparent" })}
            >
              <T v="body" weight="semibold">
                {r.name}
                {r.hindiName && locale === "hi" ? `  ${r.hindiName}` : ""}
              </T>
              <T v="caption" color={c.text3}>
                {[r.admin1, r.country].filter(Boolean).join(", ")}
              </T>
            </Pressable>
          ))}
        </Animated.View>
      ) : q.trim().length >= 2 ? (
        <T v="caption" color={c.text3} style={{ marginTop: 8, marginLeft: 4 }}>
          {t("birth.noPlaces")}
        </T>
      ) : null}
    </View>
  );
}

function DateTimeField({ mode, value, onChange, disabled }: { mode: "date" | "time"; value: Date; onChange: (d: Date) => void; disabled?: boolean }) {
  const c = useTheme();
  const { locale } = useT();
  if (Platform.OS === "ios") {
    return (
      <View style={{ alignItems: "flex-start", opacity: disabled ? 0.4 : 1 }} pointerEvents={disabled ? "none" : "auto"}>
        <DateTimePicker value={value} mode={mode} display="compact" maximumDate={mode === "date" ? new Date() : undefined} minimumDate={mode === "date" ? new Date(1800, 0, 1) : undefined} onChange={(_, d) => d && onChange(d)} accentColor={c.violet} themeVariant={c.scheme} locale={locale === "hi" ? "hi-IN" : "en-IN"} />
      </View>
    );
  }
  const label = mode === "date" ? new Intl.DateTimeFormat(locale === "hi" ? "hi-IN" : "en-IN", { day: "numeric", month: "long", year: "numeric" }).format(value) : new Intl.DateTimeFormat(locale === "hi" ? "hi-IN" : "en-IN", { hour: "numeric", minute: "2-digit" }).format(value);
  return (
    <Pressable
      disabled={disabled}
      onPress={() => DateTimePickerAndroid.open({ value, mode, is24Hour: false, maximumDate: mode === "date" ? new Date() : undefined, onChange: (_, d) => d && onChange(d) })}
      style={{ height: 54, borderRadius: 18, backgroundColor: c.fill, paddingHorizontal: 16, justifyContent: "center", opacity: disabled ? 0.4 : 1 }}
    >
      <T v="body">{label}</T>
    </Pressable>
  );
}

export function BirthForm({ initial, mode, onSubmit, submitLabel, onPlaceActive }: { initial?: Profile | null; mode: "self" | "other"; onSubmit: (p: Profile) => void; submitLabel?: string; onPlaceActive?: () => void }) {
  const c = useTheme();
  const { t } = useT();
  const input = useInputStyle();
  const b = initial?.birth;
  const [name, setName] = useState(initial?.name ?? "");
  const [date, setDate] = useState(() => (b ? new Date(`${b.date}T12:00:00`) : new Date(1995, 0, 1, 12)));
  const [time, setTime] = useState(() => {
    const d = new Date(2000, 0, 1, 6, 30);
    if (b?.time) {
      const [h, m] = b.time.split(":").map(Number);
      d.setHours(h ?? 6, m ?? 30);
    }
    return d;
  });
  const [accuracy, setAccuracy] = useState<"exact" | "approximate" | "unknown">(b?.timeAccuracy ?? "exact");
  const [relation, setRelation] = useState<Relation>(initial?.relation && initial.relation !== "self" ? initial.relation : "family");
  const [place, setPlace] = useState<Place | null>(b ? { name: b.placeName?.split(",")[0] ?? "", detail: b.placeName?.split(",").slice(1).join(",").trim() ?? "", latitude: b.latitude, longitude: b.longitude, timeZone: b.timeZone } : null);
  const [consent, setConsent] = useState(initial?.consentConfirmed ?? false);
  const [error, setError] = useState<string | null>(null);

  const submit = () => {
    if (!name.trim()) return setError(t("birth.errors.name"));
    if (!place) return setError(t("birth.errors.place"));
    if (mode === "other" && !consent) return setError(t("birth.errors.consent"));
    setError(null);
    const now = new Date().toISOString();
    onSubmit({
      id: initial?.id ?? uid(),
      name: name.trim(),
      relation: mode === "self" ? "self" : relation,
      gender: initial?.gender ?? null,
      birth: {
        date: `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`,
        time: accuracy === "unknown" ? null : `${pad(time.getHours())}:${pad(time.getMinutes())}:00`,
        timeAccuracy: accuracy,
        approxWindowMinutes: accuracy === "approximate" ? 30 : undefined,
        latitude: place.latitude,
        longitude: place.longitude,
        timeZone: place.timeZone,
        placeName: place.detail ? `${place.name}, ${place.detail}` : place.name,
      },
      consentConfirmed: mode === "self" ? true : consent,
      source: initial?.source ?? "entered",
      createdAt: initial?.createdAt ?? now,
      updatedAt: now,
    });
  };

  return (
    <View style={{ gap: 20 }}>
      <Field label={t("birth.name")}>
        <TextInput value={name} onChangeText={setName} placeholder={t("birth.namePlaceholder")} placeholderTextColor={c.text3} autoComplete="name" textContentType="name" style={input} />
      </Field>
      {mode === "other" ? (
        <Field label={t("birth.relation")}>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
            {(["partner", "child", "parent", "sibling", "family", "friend"] as const).map((r) => (
              <Pressable
                key={r}
                onPress={() => {
                  tap();
                  setRelation(r);
                }}
                style={{ paddingHorizontal: 14, height: 36, borderRadius: radius.pill, justifyContent: "center", backgroundColor: relation === r ? c.primary : c.fill2 }}
              >
                <T v="bodySm" weight="semibold" color={relation === r ? c.onPrimary : c.text}>
                  {t(`relation.${r}`)}
                </T>
              </Pressable>
            ))}
          </View>
        </Field>
      ) : null}
      <View style={{ flexDirection: "row", gap: 16 }}>
        <View style={{ flex: 1 }}>
          <Field label={t("birth.date")}>
            <DateTimeField mode="date" value={date} onChange={setDate} />
          </Field>
        </View>
        <View style={{ flex: 1 }}>
          <Field label={t("birth.time")}>
            <DateTimeField mode="time" value={time} onChange={setTime} disabled={accuracy === "unknown"} />
          </Field>
        </View>
      </View>
      <Field label={t("birth.accuracy")} hint={accuracy === "unknown" ? t("birth.unknownExplain") : accuracy === "approximate" ? t("birth.approxExplain") : undefined}>
        <Segmented
          value={accuracy}
          onChange={setAccuracy}
          options={[
            { value: "exact", label: t("birth.exact") },
            { value: "approximate", label: t("birth.approximate") },
            { value: "unknown", label: t("birth.unknown") },
          ]}
        />
      </Field>
      <Field label={t("birth.place")}>
        <PlaceSearch value={place} onChange={setPlace} onActive={onPlaceActive} />
      </Field>
      {mode === "other" ? (
        <Pressable
          onPress={() => {
            tap();
            setConsent(!consent);
          }}
          style={{ flexDirection: "row", gap: 12, alignItems: "flex-start" }}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: consent }}
        >
          <View style={{ width: 24, height: 24, borderRadius: 8, borderWidth: 2, borderColor: consent ? c.violet : c.line2, backgroundColor: consent ? c.violet : "transparent", alignItems: "center", justifyContent: "center", marginTop: 1 }}>
            {consent ? <Icon name="check" size={13} color="#fff" weight="bold" /> : null}
          </View>
          <T v="bodySm" color={c.text2} style={{ flex: 1 }}>
            {t("birth.consent")}
          </T>
        </Pressable>
      ) : (
        <T v="caption" color={c.text3}>
          {t("birth.consentSelf")}
        </T>
      )}
      {error ? (
        <Animated.View style={{ backgroundColor: alpha(c.rose, 0.12), borderRadius: 16, padding: 12 }}>
          <T v="bodySm" color={c.rose}>
            {error}
          </T>
        </Animated.View>
      ) : null}
      <Button title={submitLabel ?? t("birth.create")} size="lg" full onPress={submit} />
    </View>
  );
}

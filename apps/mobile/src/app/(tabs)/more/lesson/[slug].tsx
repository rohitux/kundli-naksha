import { LESSONS } from "@naksha/core/lessons";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { View } from "react-native";
import Animated from "react-native-reanimated";
import { useT } from "@/lib/i18n";
import { store, useAppState } from "@/lib/store";
import { alpha, radius, useTheme } from "@/theme";
import { Badge, Button, Press, Ring, success, Surface, T, Tag } from "@/ui/kit";
import { Screen } from "@/ui/screen";

function Option({ label, state, onPress }: { label: string; state: "idle" | "correct" | "wrong" | "dim"; onPress: () => void }) {
  const c = useTheme();
  const bg = state === "correct" ? alpha(c.mint, 0.18) : state === "wrong" ? alpha(c.rose, 0.15) : c.fill;
  const border = state === "correct" ? c.mint : state === "wrong" ? c.rose : "transparent";
  return (
    <View>
      <Press
        disabled={state !== "idle"}
        onPress={onPress}
        style={{ padding: 14, borderRadius: 18, backgroundColor: bg, borderWidth: 1.5, borderColor: border, opacity: state === "dim" ? 0.45 : 1, flexDirection: "row", alignItems: "center", gap: 10 }}
      >
        <T v="body" weight="medium" style={{ flex: 1 }}>
          {label}
        </T>
        {state === "correct" ? <Badge name="check" color={c.mint} size={22} /> : state === "wrong" ? <Badge name="close" color={c.rose} size={22} /> : null}
      </Press>
    </View>
  );
}

export default function LessonScreen() {
  const c = useTheme();
  const { t, locale } = useT();
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const learn = useAppState((s) => s.learn);
  const lesson = LESSONS.find((l) => l.slug === slug) ?? LESSONS[0]!;
  const idx = LESSONS.indexOf(lesson);
  const next = LESSONS[idx + 1];
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const all = Object.keys(answers).length === lesson.quiz.length;
  const score = lesson.quiz.filter((q, i) => answers[i] === q.answer).length;
  const L = (x: { en: string; hi: string }) => (locale === "hi" ? x.hi : x.en);

  const answer = (qi: number, oi: number) => {
    if (answers[qi] !== undefined) return;
    const nextA = { ...answers, [qi]: oi };
    setAnswers(nextA);
    if (Object.keys(nextA).length === lesson.quiz.length) {
      success();
      const s = lesson.quiz.filter((q, i) => nextA[i] === q.answer).length;
      store.update({ learn: { completed: Array.from(new Set([...learn.completed, lesson.slug])), quizScores: { ...learn.quizScores, [lesson.slug]: Math.max(s, learn.quizScores[lesson.slug] ?? 0) } } });
    }
  };

  return (
    <Screen tone="teal" nativeHeader>
      <Stack.Screen options={{ title: "", headerLargeTitle: false }} />
      <Animated.View style={{ gap: 10 }}>
        <View style={{ flexDirection: "row", gap: 6 }}>
          <Tag tone="mint">{L(lesson.category)}</Tag>
          <Tag>{t("learn.minutes", { n: lesson.minutes })}</Tag>
        </View>
        <T style={{ fontSize: 34, lineHeight: 37, letterSpacing: -1.3 }} weight="semibold">
          {L(lesson.title)}
        </T>
        <T v="bodyLg" color={c.text2}>
          {L(lesson.intro)}
        </T>
      </Animated.View>
      {lesson.sections.map((s, i) => (
        <Animated.View key={s.heading} style={{ flexDirection: "row", gap: 14 }}>
          <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: c.fill2, alignItems: "center", justifyContent: "center", marginTop: 2 }}>
            <T v="caption" weight="semibold" color={c.text2}>
              {i + 1}
            </T>
          </View>
          <View style={{ flex: 1 }}>
            <T v="title3">{s.heading}</T>
            <T v="body" style={{ marginTop: 6, lineHeight: 25 }}>
              {s.body}
            </T>
          </View>
        </Animated.View>
      ))}
      <T v="title2" style={{ marginTop: 8 }}>
        {t("learn.quiz")}
      </T>
      {lesson.quiz.map((q, qi) => {
        const picked = answers[qi];
        const revealed = picked !== undefined;
        return (
          <Surface key={q.q} style={{ gap: 10 }}>
            <T v="caption" weight="semibold" color={c.text3}>
              {qi + 1} / {lesson.quiz.length}
            </T>
            <T v="title3">{q.q}</T>
            {q.options.map((o, oi) => (
              <Option key={o} label={o} onPress={() => answer(qi, oi)} state={!revealed ? "idle" : oi === q.answer ? "correct" : picked === oi ? "wrong" : "dim"} />
            ))}
            {revealed ? (
              <Animated.View>
                <T v="bodySm" color={c.text2}>
                  <T v="bodySm" weight="semibold" color={picked === q.answer ? c.mint : c.rose}>
                    {picked === q.answer ? t("learn.correct") : t("learn.incorrect")}.{" "}
                  </T>
                  {q.explain}
                </T>
              </Animated.View>
            ) : null}
          </Surface>
        );
      })}
      {all ? (
        <Animated.View style={{ alignItems: "center", gap: 10, padding: 24, borderRadius: radius.xl, backgroundColor: c.card, borderWidth: 0.5, borderColor: c.glassBorder }}>
          <Ring value={score / lesson.quiz.length} size={116} stroke={10} color={score === lesson.quiz.length ? c.mint : c.teal} label={`${score}/${lesson.quiz.length}`}>
            <T v="title1">
              {score}
              <T v="body" color={c.text3}>
                /{lesson.quiz.length}
              </T>
            </T>
          </Ring>
          <T v="title2">{score === lesson.quiz.length ? (locale === "hi" ? "शानदार!" : "Perfect score") : locale === "hi" ? "पाठ पूरा हुआ" : "Lesson complete"}</T>
          {next ? <Button title={t("learn.next")} size="lg" onPress={() => router.replace(`/more/lesson/${next.slug}`)} style={{ alignSelf: "center" }} /> : <Button title={t("learn.title")} size="lg" onPress={() => router.back()} style={{ alignSelf: "center" }} />}
        </Animated.View>
      ) : null}
    </Screen>
  );
}

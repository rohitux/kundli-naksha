import { router, useLocalSearchParams } from "expo-router";
import { type ComponentRef, useRef } from "react";
import { KeyboardAvoidingView, ScrollView } from "react-native";
import { BirthForm } from "@/components/birth-form";
import { useT } from "@/lib/i18n";
import { store, useAppState } from "@/lib/store";
import { success, T } from "@/ui/kit";

/** Add or edit a person, presented as a full-height native sheet. */
export default function ProfileForm() {
  const { t } = useT();
  const { id, mode } = useLocalSearchParams<{ id?: string; mode?: string }>();
  const existing = useAppState((s) => s.profiles.find((p) => p.id === id) ?? null);
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const formMode = existing ? (existing.relation === "self" ? "self" : "other") : mode === "self" ? "self" : "other";
  return (
    <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
      <ScrollView ref={scroll} keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 24, paddingTop: 28, gap: 20, paddingBottom: 48 }}>
        <T v="title1">{existing ? t("common.edit") : t("nav.addProfile")}</T>
        <BirthForm
          mode={formMode}
          onPlaceActive={() => setTimeout(() => scroll.current?.scrollToEnd({ animated: true }), 250)}
          initial={existing}
          submitLabel={existing ? t("birth.saveChanges") : t("birth.create")}
          onSubmit={(p) => {
            store.upsertProfile(p);
            success();
            router.back();
          }}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

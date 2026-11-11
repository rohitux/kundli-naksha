import * as DocumentPicker from "expo-document-picker";
import { router, Stack } from "expo-router";
import { useEffect, useState } from "react";
import { View } from "react-native";
import Animated from "react-native-reanimated";
import { useT } from "@/lib/i18n";
import { alpha, radius, useTheme } from "@/theme";
import { Button, GlassIcon, Icon, PlanetOrb, T } from "@/ui/kit";
import { Screen } from "@/ui/screen";

function Orbit() {
  const c = useTheme();
  return (
    <View style={{ width: 200, height: 200, alignItems: "center", justifyContent: "center" }}>
      <View style={{ position: "absolute", width: 200, height: 200, borderRadius: 100, backgroundColor: alpha(c.sky, 0.12) }} />
      <View style={{ position: "absolute", width: 180, height: 180, borderRadius: 90, borderWidth: 1, borderColor: c.line2 }}>
        <PlanetOrb id="moon" size={26} style={{ position: "absolute", top: -13, left: 77 }} />
        <PlanetOrb id="mars" size={16} style={{ position: "absolute", bottom: 30, left: -4 }} />
      </View>
      <GlassIcon name="upload" size={100} />
    </View>
  );
}

export default function UploadScreen() {
  const c = useTheme();
  const { t, locale } = useT();
  const [file, setFile] = useState<DocumentPicker.DocumentPickerAsset | null>(null);
  const pick = async () => {
    const res = await DocumentPicker.getDocumentAsync({ type: ["application/pdf", "image/png", "image/jpeg"], copyToCacheDirectory: true });
    if (!res.canceled && res.assets[0]) setFile(res.assets[0]);
  };
  return (
    <Screen tone="ocean" nativeHeader>
      <Stack.Screen options={{ title: t("nav.upload") }} />
      <T v="body" color={c.text2}>
        {t("upload.body")}
      </T>
      <View style={{ alignItems: "center", borderRadius: radius.xl, borderWidth: 2, borderStyle: "dashed", borderColor: c.line2, paddingVertical: 28, paddingHorizontal: 20, gap: 12, backgroundColor: c.card }}>
        <Orbit />
        <T v="title2" style={{ textAlign: "center" }}>
          {locale === "hi" ? "अपनी कुंडली चुनें" : "Choose your Kundli file"}
        </T>
        <T v="bodySm" color={c.text2}>
          {locale === "hi" ? "PDF, JPG या PNG" : "PDF, JPG or PNG"}
        </T>
        <Button title={t("upload.choose")} size="lg" onPress={pick} style={{ alignSelf: "center", marginTop: 6 }} />
      </View>
      {file ? (
        <Animated.View style={{ gap: 12 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 12, padding: 12, borderRadius: radius.md, backgroundColor: c.card, borderWidth: 0.5, borderColor: c.glassBorder }}>
            <View style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: alpha(c.sky, 0.2), alignItems: "center", justifyContent: "center" }}>
              <Icon name={file.mimeType === "application/pdf" ? "doc" : "photo"} size={20} color={c.sky} />
            </View>
            <View style={{ flex: 1 }}>
              <T v="bodySm" weight="semibold" numberOfLines={1}>
                {file.name}
              </T>
              <T v="caption" color={c.text3}>
                {file.size ? `${Math.max(1, Math.round(file.size / 1024))} KB` : ""}
              </T>
            </View>
          </View>
          <View style={{ backgroundColor: alpha(c.sun, 0.12), borderRadius: radius.md, padding: 14, gap: 10 }}>
            <T v="bodySm">{t("upload.aiNeeded")}</T>
            <Button title={t("upload.enterManually")} variant="secondary" onPress={() => router.push({ pathname: "/profile-form", params: { mode: "other" } })} />
          </View>
        </Animated.View>
      ) : null}
      <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
        <GlassIcon name="shield" size={22} />
        <T v="caption" color={c.text3} style={{ flex: 1 }}>
          {t("upload.original")}
        </T>
      </View>
    </Screen>
  );
}

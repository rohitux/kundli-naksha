import { formatBirthDate, formatBirthTime } from "@naksha/core/format";
import { router, useLocalSearchParams } from "expo-router";
import { useMemo } from "react";
import { ScrollView, View } from "react-native";
import { useT } from "@/lib/i18n";
import { profileFromInvite } from "@/lib/invite";
import { L } from "@/lib/place";
import { store, useAppState } from "@/lib/store";
import { useTheme } from "@/theme";
import { Avatar, Button, success, T } from "@/ui/kit";

/** Opened from a partner's invite link: add them in one tap and go to Match. */
export default function Invite() {
  const c = useTheme();
  const { locale } = useT();
  const params = useLocalSearchParams();
  const profile = useMemo(() => profileFromInvite(params as Record<string, string>), [params]);
  const profiles = useAppState((s) => s.profiles);
  const duplicate = profile ? profiles.find((p) => p.name === profile.name && p.birth.date === profile.birth.date) : null;

  if (!profile) {
    return (
      <View style={{ flex: 1, padding: 24, gap: 12 }}>
        <T v="title2">{L(locale, "This link is incomplete", "यह लिंक अधूरा है")}</T>
        <T v="body" color={c.text2}>
          {L(locale, "Ask for the invite to be sent again.", "निमंत्रण दोबारा भेजने को कहें।")}
        </T>
        <Button title={L(locale, "Close", "बंद करें")} variant="secondary" onPress={() => router.back()} />
      </View>
    );
  }
  const b = profile.birth;
  return (
    <ScrollView contentContainerStyle={{ padding: 24, paddingTop: 32, gap: 18, alignItems: "center" }}>
      <Avatar name={profile.name} id={profile.id} size={84} />
      <T v="title1" style={{ textAlign: "center" }}>
        {L(locale, `${profile.name.split(" ")[0]} wants to match Kundlis`, `${profile.name.split(" ")[0]} कुंडली मिलाना चाहते हैं`)}
      </T>
      <T v="body" color={c.text2} style={{ textAlign: "center" }}>
        {formatBirthDate(b.date, locale)}
        {b.time ? `, ${formatBirthTime(b.time, locale)}` : ""}
        {b.placeName ? ` · ${b.placeName}` : ""}
      </T>
      <View style={{ backgroundColor: c.fill, borderRadius: 18, padding: 14, alignSelf: "stretch" }}>
        <T v="caption" color={c.text2}>
          {L(locale, "Their details will be saved only on this phone, as a partner profile. You can delete it any time from Profiles.", "उनका विवरण केवल इस फ़ोन पर, साथी प्रोफ़ाइल के रूप में सहेजा जाएगा। आप इसे कभी भी हटा सकते हैं।")}
        </T>
      </View>
      <Button
        full
        title={duplicate ? L(locale, "Already added: open Match", "पहले से जुड़ा: मिलान खोलें") : L(locale, "Add and see our match", "जोड़ें और मिलान देखें")}
        onPress={() => {
          if (!duplicate) {
            const hadProfiles = store.get().profiles.length > 0;
            store.upsertProfile(profile);
            // Keep the person's own profile active if they already had one.
            if (hadProfiles) store.update({ activeProfileId: store.get().activeProfileId });
            success();
          }
          router.replace(store.get().profiles.length > 1 ? "/match" : "/start");
        }}
      />
      <Button full variant="secondary" title={L(locale, "Not now", "अभी नहीं")} onPress={() => router.back()} />
    </ScrollView>
  );
}

import { Feather } from "@expo/vector-icons";
import { Image } from "expo-image";
import { router } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";
import type { Politician } from "@workspace/api-client-react";

export function PoliticianCard({ politician }: { politician: Politician }) {
  const colors = useColors();

  return (
    <Pressable
      testID={`politician-${politician.id}`}
      onPress={() => router.push(`/politician/${politician.id}`)}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.cardBorder,
          borderRadius: colors.radius,
          opacity: pressed ? 0.85 : 1,
        },
      ]}
    >
      <View style={styles.row}>
        <Image
          source={{ uri: politician.photoUrl }}
          style={[styles.avatar, { borderColor: colors.cardBorder }]}
          contentFit="cover"
          transition={200}
        />
        <View style={{ flex: 1 }}>
          <Text style={[styles.name, { color: colors.foreground }]} numberOfLines={1}>
            {politician.name}
          </Text>
          <View style={styles.metaRow}>
            <View style={[styles.rolePill, { backgroundColor: colors.secondary }]}>
              <Text style={[styles.roleText, { color: colors.secondaryForeground }]} numberOfLines={1}>
                {politician.role}
              </Text>
            </View>
            <View style={styles.partyRow}>
              <Feather name="map-pin" size={11} color={colors.mutedForeground} />
              <Text style={[styles.party, { color: colors.mutedForeground }]} numberOfLines={1}>
                {politician.party} · {politician.state}
              </Text>
            </View>
          </View>
        </View>
      </View>

      <Text style={[styles.bio, { color: colors.mutedForeground }]} numberOfLines={2}>
        {politician.bio}
      </Text>

      <View style={styles.footer}>
        <Text style={[styles.link, { color: colors.primary }]}>Ver perfil</Text>
        <Feather name="arrow-right" size={15} color={colors.primary} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 1, padding: 16 },
  row: { flexDirection: "row", gap: 14, alignItems: "center" },
  avatar: { width: 56, height: 56, borderRadius: 999, borderWidth: 1 },
  name: { fontSize: 16, fontFamily: "Inter_700Bold" },
  metaRow: { flexDirection: "row", alignItems: "center", gap: 8, marginTop: 6 },
  rolePill: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6, maxWidth: 130 },
  roleText: { fontSize: 11, fontFamily: "Inter_500Medium" },
  partyRow: { flexDirection: "row", alignItems: "center", gap: 4, flexShrink: 1 },
  party: { fontSize: 12, fontFamily: "Inter_400Regular" },
  bio: { fontSize: 13, lineHeight: 19, marginTop: 14 },
  footer: { flexDirection: "row", alignItems: "center", gap: 5, marginTop: 14 },
  link: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
});

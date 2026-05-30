import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { CategoryBadge, StatusBadge } from "@/components/Badge";
import { useColors } from "@/hooks/useColors";
import type { ElectoralPromise } from "@workspace/api-client-react";

export function PromiseCard({ promise }: { promise: ElectoralPromise }) {
  const colors = useColors();

  return (
    <Pressable
      testID={`promise-${promise.id}`}
      onPress={() => router.push(`/promise/${promise.id}`)}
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
      <View style={styles.header}>
        <CategoryBadge value={promise.category} />
        <StatusBadge value={promise.status} />
      </View>

      <Text style={[styles.text, { color: colors.foreground }]} numberOfLines={3}>
        {promise.text}
      </Text>

      <View style={styles.meta}>
        <View style={styles.metaItem}>
          <Feather name="calendar" size={13} color={colors.mutedForeground} />
          <Text style={[styles.metaText, { color: colors.mutedForeground }]}>
            Prazo {promise.deadline}
          </Text>
        </View>
        <View style={styles.metaItem}>
          <Feather name="trending-up" size={13} color={colors.mutedForeground} />
          <Text style={[styles.metaText, { color: colors.mutedForeground }]}>
            <Text style={{ color: colors.foreground, fontFamily: "Inter_600SemiBold" }}>
              {promise.confidence}%
            </Text>{" "}
            confiança
          </Text>
        </View>
      </View>

      <View style={styles.track}>
        <LinearGradient
          colors={["#3b82f6", "#60a5fa"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.fill, { width: `${promise.confidence}%` }]}
        />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 1, padding: 16 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 8 },
  text: { fontSize: 14, lineHeight: 20, marginTop: 12 },
  meta: { flexDirection: "row", justifyContent: "space-between", marginTop: 14 },
  metaItem: { flexDirection: "row", alignItems: "center", gap: 6 },
  metaText: { fontSize: 12, fontFamily: "Inter_400Regular" },
  track: {
    height: 4,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.06)",
    overflow: "hidden",
    marginTop: 12,
  },
  fill: { height: "100%", borderRadius: 999 },
});

import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { categoryChartColors, categoryLabels } from "@/constants/labels";
import { useColors } from "@/hooks/useColors";
import type { CategoryBreakdown } from "@workspace/api-client-react";

export function CategoryPerformance({ data }: { data: CategoryBreakdown[] }) {
  const colors = useColors();

  if (!data || data.length === 0) {
    return (
      <Text style={[styles.empty, { color: colors.mutedForeground }]}>
        Sem dados de desempenho por área.
      </Text>
    );
  }

  return (
    <View style={{ gap: 18 }}>
      {data.map((row) => {
        const color = categoryChartColors[row.category] ?? colors.primary;
        return (
          <View key={row.category}>
            <View style={styles.labelRow}>
              <Text style={[styles.category, { color: colors.foreground }]}>
                {categoryLabels[row.category] ?? row.category}
              </Text>
              <Text style={[styles.score, { color }]}>{row.score}</Text>
            </View>
            <View style={styles.track}>
              <View style={[styles.fill, { width: `${row.score}%`, backgroundColor: color }]} />
            </View>
            <Text style={[styles.detail, { color: colors.mutedForeground }]}>
              {row.completed} concluídas · {row.inProgress} em andamento · {row.total} no total
            </Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  labelRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 8 },
  category: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  score: { fontSize: 14, fontFamily: "Inter_700Bold", fontVariant: ["tabular-nums"] },
  track: {
    height: 8,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.06)",
    overflow: "hidden",
  },
  fill: { height: "100%", borderRadius: 999 },
  detail: { fontSize: 11, marginTop: 6, fontFamily: "Inter_400Regular" },
  empty: { fontSize: 14, textAlign: "center", paddingVertical: 24 },
});

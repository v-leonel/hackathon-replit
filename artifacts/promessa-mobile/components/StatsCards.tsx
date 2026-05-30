import { Feather } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { ReliabilityGauge } from "@/components/ReliabilityGauge";
import { useColors } from "@/hooks/useColors";
import type { PoliticianStats } from "@workspace/api-client-react";

type CardDef = {
  label: string;
  value: number;
  icon: keyof typeof Feather.glyphMap;
  color: string;
};

export function StatsCards({ stats }: { stats: PoliticianStats }) {
  const colors = useColors();

  const cards: CardDef[] = [
    { label: "Concluídas", value: stats.completed, icon: "check-circle", color: "#34d399" },
    { label: "Em Andamento", value: stats.inProgress, icon: "clock", color: "#fbbf24" },
    { label: "Sem Evidências", value: stats.noEvidence, icon: "alert-circle", color: "#94a3b8" },
    { label: "Total", value: stats.total, icon: "shield", color: "#60a5fa" },
  ];

  return (
    <View style={styles.wrap}>
      <View
        style={[
          styles.gaugeCard,
          { backgroundColor: colors.card, borderColor: colors.cardBorder, borderRadius: colors.radius },
        ]}
      >
        <ReliabilityGauge score={stats.reliabilityIndex} size={104} />
        <Text style={[styles.gaugeLabel, { color: colors.mutedForeground }]}>Confiabilidade</Text>
      </View>

      <View style={styles.grid}>
        {cards.map((c) => {
          const pct = stats.total > 0 ? (c.value / stats.total) * 100 : 0;
          return (
            <View
              key={c.label}
              style={[
                styles.statCard,
                { backgroundColor: colors.card, borderColor: colors.cardBorder, borderRadius: colors.radius },
              ]}
            >
              <View style={[styles.iconWrap, { backgroundColor: `${c.color}1a` }]}>
                <Feather name={c.icon} size={15} color={c.color} />
              </View>
              <Text style={[styles.statValue, { color: c.color }]}>{c.value}</Text>
              <Text style={[styles.statLabel, { color: colors.mutedForeground }]} numberOfLines={1}>
                {c.label}
              </Text>
              <View style={styles.track}>
                <View style={[styles.fill, { width: `${pct}%`, backgroundColor: c.color }]} />
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 12 },
  gaugeCard: {
    borderWidth: 1,
    paddingVertical: 18,
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  gaugeLabel: { fontSize: 12, fontFamily: "Inter_500Medium" },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  statCard: { flexGrow: 1, flexBasis: "47%", borderWidth: 1, padding: 14 },
  iconWrap: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  statValue: { fontSize: 24, fontFamily: "Inter_700Bold", fontVariant: ["tabular-nums"] },
  statLabel: { fontSize: 12, marginTop: 2, fontFamily: "Inter_400Regular" },
  track: {
    height: 4,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.06)",
    overflow: "hidden",
    marginTop: 10,
  },
  fill: { height: "100%", borderRadius: 999, opacity: 0.65 },
});

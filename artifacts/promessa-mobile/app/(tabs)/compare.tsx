import { Feather } from "@expo/vector-icons";
import { Image } from "expo-image";
import React, { useState } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ReliabilityGauge } from "@/components/ReliabilityGauge";
import { categoryChartColors, categoryLabels } from "@/constants/labels";
import { useColors } from "@/hooks/useColors";
import {
  getComparePoliticiansQueryKey,
  useComparePoliticians,
  useListPoliticians,
} from "@workspace/api-client-react";

const MAX_SELECTION = 4;

export default function CompareScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [selected, setSelected] = useState<string[]>([]);

  const { data: politicians } = useListPoliticians();
  const { data: comparison, isLoading } = useComparePoliticians(
    { ids: selected.join(",") },
    {
      query: {
        enabled: selected.length >= 2,
        queryKey: getComparePoliticiansQueryKey({ ids: selected.join(",") }),
      },
    },
  );

  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const toggle = (id: string) => {
    setSelected((prev) => {
      if (prev.includes(id)) return prev.filter((p) => p !== id);
      if (prev.length >= MAX_SELECTION) return prev;
      return [...prev, id];
    });
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: topPad + 12, borderBottomColor: colors.border }]}>
        <Text style={[styles.title, { color: colors.foreground }]}>Comparar</Text>
        <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
          Selecione de 2 a {MAX_SELECTION} políticos
        </Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.chips}>
          {(politicians ?? []).map((p) => {
            const isOn = selected.includes(p.id);
            const disabled = !isOn && selected.length >= MAX_SELECTION;
            return (
              <Pressable
                key={p.id}
                testID={`compare-select-${p.id}`}
                onPress={() => toggle(p.id)}
                style={[
                  styles.chip,
                  {
                    backgroundColor: isOn ? "rgba(59,130,246,0.15)" : colors.card,
                    borderColor: isOn ? colors.primary : colors.cardBorder,
                    opacity: disabled ? 0.4 : 1,
                  },
                ]}
              >
                <Image source={{ uri: p.photoUrl }} style={styles.chipAvatar} contentFit="cover" />
                <Text
                  style={[styles.chipText, { color: isOn ? colors.primary : colors.foreground }]}
                  numberOfLines={1}
                >
                  {p.name}
                </Text>
                {isOn && <Feather name="check" size={14} color={colors.primary} />}
              </Pressable>
            );
          })}
        </View>

        {selected.length < 2 ? (
          <View style={styles.placeholder}>
            <Feather name="bar-chart-2" size={36} color={colors.mutedForeground} />
            <Text style={[styles.placeholderTitle, { color: colors.foreground }]}>
              Compare lado a lado
            </Text>
            <Text style={[styles.placeholderText, { color: colors.mutedForeground }]}>
              Escolha pelo menos dois políticos acima para ver os índices de confiabilidade
              e o desempenho por área.
            </Text>
          </View>
        ) : isLoading ? (
          <View style={styles.placeholder}>
            <Text style={[styles.placeholderText, { color: colors.mutedForeground }]}>
              Carregando comparação…
            </Text>
          </View>
        ) : (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.columns}
          >
            {(comparison ?? []).map((item) => (
              <View
                key={item.politician.id}
                style={[
                  styles.column,
                  { backgroundColor: colors.card, borderColor: colors.cardBorder, borderRadius: colors.radius },
                ]}
              >
                <Image
                  source={{ uri: item.politician.photoUrl }}
                  style={[styles.colAvatar, { borderColor: colors.cardBorder }]}
                  contentFit="cover"
                />
                <Text style={[styles.colName, { color: colors.foreground }]} numberOfLines={1}>
                  {item.politician.name}
                </Text>
                <Text style={[styles.colParty, { color: colors.mutedForeground }]} numberOfLines={1}>
                  {item.politician.party} · {item.politician.state}
                </Text>

                <View style={{ marginVertical: 12, alignItems: "center" }}>
                  <ReliabilityGauge score={item.stats.reliabilityIndex} size={92} strokeWidth={7} />
                </View>

                <View style={styles.statRow}>
                  <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Concluídas</Text>
                  <Text style={[styles.statVal, { color: "#34d399" }]}>{item.stats.completed}</Text>
                </View>
                <View style={styles.statRow}>
                  <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Em andamento</Text>
                  <Text style={[styles.statVal, { color: "#fbbf24" }]}>{item.stats.inProgress}</Text>
                </View>
                <View style={styles.statRow}>
                  <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Sem evidências</Text>
                  <Text style={[styles.statVal, { color: "#94a3b8" }]}>{item.stats.noEvidence}</Text>
                </View>

                <View style={[styles.divider, { backgroundColor: colors.border }]} />

                {item.stats.byCategory.map((c) => {
                  const color = categoryChartColors[c.category] ?? colors.primary;
                  return (
                    <View key={c.category} style={{ marginBottom: 10 }}>
                      <View style={styles.catRow}>
                        <Text style={[styles.catLabel, { color: colors.foreground }]}>
                          {categoryLabels[c.category] ?? c.category}
                        </Text>
                        <Text style={[styles.catScore, { color }]}>{c.score}</Text>
                      </View>
                      <View style={styles.track}>
                        <View style={[styles.fill, { width: `${c.score}%`, backgroundColor: color }]} />
                      </View>
                    </View>
                  );
                })}
              </View>
            ))}
          </ScrollView>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 20, paddingBottom: 16, borderBottomWidth: 1 },
  title: { fontSize: 22, fontFamily: "Inter_700Bold" },
  subtitle: { fontSize: 13, fontFamily: "Inter_400Regular", marginTop: 2 },
  scroll: { padding: 20, paddingBottom: 120 },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderWidth: 1,
    borderRadius: 999,
    paddingVertical: 6,
    paddingHorizontal: 10,
    maxWidth: "100%",
  },
  chipAvatar: { width: 24, height: 24, borderRadius: 999 },
  chipText: { fontSize: 13, fontFamily: "Inter_500Medium", maxWidth: 150 },
  placeholder: { alignItems: "center", paddingTop: 64, gap: 10, paddingHorizontal: 20 },
  placeholderTitle: { fontSize: 16, fontFamily: "Inter_600SemiBold", marginTop: 4 },
  placeholderText: { fontSize: 13, fontFamily: "Inter_400Regular", textAlign: "center", lineHeight: 19 },
  columns: { gap: 12, paddingTop: 20, paddingRight: 4 },
  column: { width: 250, borderWidth: 1, padding: 16, alignItems: "stretch" },
  colAvatar: { width: 52, height: 52, borderRadius: 999, borderWidth: 1, alignSelf: "center" },
  colName: { fontSize: 15, fontFamily: "Inter_700Bold", textAlign: "center", marginTop: 10 },
  colParty: { fontSize: 12, fontFamily: "Inter_400Regular", textAlign: "center", marginTop: 2 },
  statRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginVertical: 3 },
  statLabel: { fontSize: 12, fontFamily: "Inter_400Regular" },
  statVal: { fontSize: 14, fontFamily: "Inter_700Bold", fontVariant: ["tabular-nums"] },
  divider: { height: 1, marginVertical: 12 },
  catRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 5 },
  catLabel: { fontSize: 12, fontFamily: "Inter_500Medium" },
  catScore: { fontSize: 12, fontFamily: "Inter_700Bold", fontVariant: ["tabular-nums"] },
  track: { height: 6, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.06)", overflow: "hidden" },
  fill: { height: "100%", borderRadius: 999 },
});

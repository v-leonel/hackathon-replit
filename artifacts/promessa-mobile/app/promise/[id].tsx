import { Feather } from "@expo/vector-icons";
import { Stack, useLocalSearchParams } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import React from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { CategoryBadge, StatusBadge } from "@/components/Badge";
import { useColors } from "@/hooks/useColors";
import { useGetPromise } from "@workspace/api-client-react";

export default function PromiseDetailScreen() {
  const colors = useColors();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: promise, isLoading, isError } = useGetPromise(id);

  if (isLoading) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  if (isError || !promise) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <Feather name="alert-circle" size={36} color={colors.mutedForeground} />
        <Text style={[styles.errText, { color: colors.foreground }]}>
          Promessa não encontrada.
        </Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Stack.Screen options={{ title: "Promessa" }} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.badges}>
          <CategoryBadge value={promise.category} />
          <StatusBadge value={promise.status} />
        </View>

        <Text style={[styles.politician, { color: colors.mutedForeground }]}>
          {promise.politicianName}
        </Text>
        <Text style={[styles.text, { color: colors.foreground }]}>{promise.text}</Text>

        <View style={styles.metaGrid}>
          <View style={[styles.metaBox, { backgroundColor: colors.card, borderColor: colors.cardBorder, borderRadius: colors.radius }]}>
            <Feather name="calendar" size={15} color={colors.mutedForeground} />
            <Text style={[styles.metaLabel, { color: colors.mutedForeground }]}>Prazo</Text>
            <Text style={[styles.metaValue, { color: colors.foreground }]}>{promise.deadline}</Text>
          </View>
          <View style={[styles.metaBox, { backgroundColor: colors.card, borderColor: colors.cardBorder, borderRadius: colors.radius }]}>
            <Feather name="trending-up" size={15} color={colors.mutedForeground} />
            <Text style={[styles.metaLabel, { color: colors.mutedForeground }]}>Confiança</Text>
            <Text style={[styles.metaValue, { color: colors.foreground }]}>{promise.confidence}%</Text>
          </View>
        </View>

        <Section title="Análise da IA" icon="zap" colors={colors}>
          <Text style={[styles.justification, { color: colors.foreground }]}>
            {promise.justification}
          </Text>
        </Section>

        {promise.evidence.length > 0 && (
          <Section title="Evidências" icon="file-text" colors={colors}>
            <View style={{ gap: 10 }}>
              {promise.evidence.map((ev) => (
                <Pressable
                  key={ev.id}
                  testID={`evidence-${ev.id}`}
                  onPress={() => WebBrowser.openBrowserAsync(ev.sourceUrl)}
                  style={({ pressed }) => [
                    styles.evidence,
                    { borderColor: colors.cardBorder, opacity: pressed ? 0.7 : 1, borderRadius: colors.radius },
                  ]}
                >
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.evTitle, { color: colors.foreground }]}>{ev.title}</Text>
                    <Text style={[styles.evDesc, { color: colors.mutedForeground }]} numberOfLines={2}>
                      {ev.description}
                    </Text>
                    <Text style={[styles.evDate, { color: colors.mutedForeground }]}>{ev.date}</Text>
                  </View>
                  <Feather name="external-link" size={16} color={colors.primary} />
                </Pressable>
              ))}
            </View>
          </Section>
        )}

        {promise.timeline.length > 0 && (
          <Section title="Linha do tempo" icon="clock" colors={colors}>
            <View>
              {promise.timeline.map((ev, idx) => (
                <View key={ev.id} style={styles.timelineRow}>
                  <View style={styles.timelineMarker}>
                    <View style={[styles.dot, { backgroundColor: colors.primary }]} />
                    {idx < promise.timeline.length - 1 && (
                      <View style={[styles.line, { backgroundColor: colors.border }]} />
                    )}
                  </View>
                  <View style={{ flex: 1, paddingBottom: 18 }}>
                    <Text style={[styles.tlYear, { color: colors.primary }]}>
                      {ev.month ? `${String(ev.month).padStart(2, "0")}/` : ""}
                      {ev.year}
                    </Text>
                    <Text style={[styles.tlDesc, { color: colors.foreground }]}>{ev.description}</Text>
                  </View>
                </View>
              ))}
            </View>
          </Section>
        )}
      </ScrollView>
    </View>
  );
}

function Section({
  title,
  icon,
  colors,
  children,
}: {
  title: string;
  icon: keyof typeof Feather.glyphMap;
  colors: ReturnType<typeof useColors>;
  children: React.ReactNode;
}) {
  return (
    <View
      style={[
        styles.section,
        { backgroundColor: colors.card, borderColor: colors.cardBorder, borderRadius: colors.radius },
      ]}
    >
      <View style={styles.sectionHeader}>
        <Feather name={icon} size={15} color={colors.primary} />
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>{title}</Text>
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: "center", justifyContent: "center", gap: 10 },
  errText: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  content: { padding: 20, paddingBottom: 60, gap: 16 },
  badges: { flexDirection: "row", gap: 8 },
  politician: { fontSize: 13, fontFamily: "Inter_500Medium", marginTop: 2 },
  text: { fontSize: 18, lineHeight: 26, fontFamily: "Inter_600SemiBold" },
  metaGrid: { flexDirection: "row", gap: 12 },
  metaBox: { flex: 1, borderWidth: 1, padding: 14, gap: 4 },
  metaLabel: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 4 },
  metaValue: { fontSize: 18, fontFamily: "Inter_700Bold", fontVariant: ["tabular-nums"] },
  section: { borderWidth: 1, padding: 16 },
  sectionHeader: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 12 },
  sectionTitle: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  justification: { fontSize: 14, lineHeight: 21 },
  evidence: { flexDirection: "row", alignItems: "center", gap: 12, borderWidth: 1, padding: 14 },
  evTitle: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  evDesc: { fontSize: 13, lineHeight: 18, marginTop: 4 },
  evDate: { fontSize: 11, fontFamily: "Inter_400Regular", marginTop: 6 },
  timelineRow: { flexDirection: "row", gap: 14 },
  timelineMarker: { alignItems: "center", width: 12 },
  dot: { width: 12, height: 12, borderRadius: 999, marginTop: 3 },
  line: { width: 2, flex: 1, marginTop: 2 },
  tlYear: { fontSize: 13, fontFamily: "Inter_700Bold", fontVariant: ["tabular-nums"] },
  tlDesc: { fontSize: 14, lineHeight: 20, marginTop: 2 },
});

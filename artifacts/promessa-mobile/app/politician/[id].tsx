import { Feather } from "@expo/vector-icons";
import { Image } from "expo-image";
import { router, Stack, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { CategoryBadge, ProjectStatusBadge } from "@/components/Badge";
import { CategoryPerformance } from "@/components/CategoryPerformance";
import { PromiseCard } from "@/components/PromiseCard";
import { StatsCards } from "@/components/StatsCards";
import { projectTypeLabels } from "@/constants/labels";
import { useColors } from "@/hooks/useColors";
import {
  useGetPolitician,
  useGetPoliticianStats,
  useListPoliticianProjects,
  useListPoliticianPromises,
  type Project,
} from "@workspace/api-client-react";

type Tab = "promessas" | "projetos" | "desempenho";

const TABS: { key: Tab; label: string }[] = [
  { key: "promessas", label: "Promessas" },
  { key: "projetos", label: "Projetos" },
  { key: "desempenho", label: "Desempenho" },
];

export default function PoliticianDetailScreen() {
  const colors = useColors();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [tab, setTab] = useState<Tab>("promessas");

  const { data: politician, isLoading: loadingP } = useGetPolitician(id);
  const { data: stats } = useGetPoliticianStats(id);
  const { data: promises } = useListPoliticianPromises(id);
  const { data: projects } = useListPoliticianProjects(id);

  if (loadingP || !politician) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <Stack.Screen options={{ title: "" }} />
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Stack.Screen
        options={{
          title: politician.name,
          headerRight: () => (
            <Pressable
              testID="open-chat"
              onPress={() => router.push({ pathname: "/chat/[id]", params: { id } })}
              hitSlop={10}
              style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}
            >
              <Feather name="message-circle" size={22} color={colors.primary} />
            </Pressable>
          ),
        }}
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.profile}>
          <Image
            source={{ uri: politician.photoUrl }}
            style={[styles.avatar, { borderColor: colors.cardBorder }]}
            contentFit="cover"
            transition={200}
          />
          <Text style={[styles.name, { color: colors.foreground }]}>{politician.name}</Text>
          <View style={[styles.rolePill, { backgroundColor: colors.secondary }]}>
            <Text style={[styles.roleText, { color: colors.secondaryForeground }]}>
              {politician.role}
            </Text>
          </View>
          <View style={styles.metaRow}>
            <Feather name="map-pin" size={13} color={colors.mutedForeground} />
            <Text style={[styles.meta, { color: colors.mutedForeground }]}>
              {politician.party} · {politician.state}
            </Text>
            <Text style={[styles.meta, { color: colors.mutedForeground }]}>
              · {politician.mandateStart}–{politician.mandateEnd}
            </Text>
          </View>
          <Text style={[styles.bio, { color: colors.mutedForeground }]}>{politician.bio}</Text>
        </View>

        <Pressable
          testID="open-chat-cta"
          onPress={() => router.push({ pathname: "/chat/[id]", params: { id } })}
          style={({ pressed }) => [
            styles.chatCta,
            { borderColor: colors.primary, opacity: pressed ? 0.7 : 1, borderRadius: colors.radius },
          ]}
        >
          <Feather name="message-circle" size={16} color={colors.primary} />
          <Text style={[styles.chatCtaText, { color: colors.primary }]}>
            Perguntar à IA sobre este político
          </Text>
        </Pressable>

        {stats && <StatsCards stats={stats} />}

        <View style={[styles.segment, { backgroundColor: colors.muted }]}>
          {TABS.map((t) => {
            const active = tab === t.key;
            return (
              <Pressable
                key={t.key}
                testID={`tab-${t.key}`}
                onPress={() => setTab(t.key)}
                style={[styles.segItem, active && { backgroundColor: colors.card }]}
              >
                <Text
                  style={[
                    styles.segText,
                    { color: active ? colors.foreground : colors.mutedForeground },
                  ]}
                >
                  {t.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <View style={{ gap: 12 }}>
          {tab === "promessas" &&
            (promises && promises.length > 0 ? (
              promises.map((p) => <PromiseCard key={p.id} promise={p} />)
            ) : (
              <EmptyText text="Nenhuma promessa registrada." color={colors.mutedForeground} />
            ))}

          {tab === "projetos" &&
            (projects && projects.length > 0 ? (
              projects.map((p) => <ProjectItem key={p.id} project={p} />)
            ) : (
              <EmptyText text="Nenhum projeto registrado." color={colors.mutedForeground} />
            ))}

          {tab === "desempenho" &&
            (stats ? (
              <View
                style={[
                  styles.perfCard,
                  { backgroundColor: colors.card, borderColor: colors.cardBorder, borderRadius: colors.radius },
                ]}
              >
                <CategoryPerformance data={stats.byCategory} />
              </View>
            ) : (
              <EmptyText text="Sem dados de desempenho." color={colors.mutedForeground} />
            ))}
        </View>
      </ScrollView>
    </View>
  );
}

function ProjectItem({ project }: { project: Project }) {
  const colors = useColors();
  return (
    <View
      style={[
        styles.projectCard,
        { backgroundColor: colors.card, borderColor: colors.cardBorder, borderRadius: colors.radius },
      ]}
    >
      <View style={styles.projectHeader}>
        <View style={[styles.typePill, { backgroundColor: colors.secondary }]}>
          <Text style={[styles.typeText, { color: colors.secondaryForeground }]}>
            {projectTypeLabels[project.type] ?? project.type} · {project.year}
          </Text>
        </View>
        <ProjectStatusBadge value={project.status} />
      </View>
      <Text style={[styles.projectTitle, { color: colors.foreground }]}>{project.title}</Text>
      <Text style={[styles.projectDesc, { color: colors.mutedForeground }]} numberOfLines={3}>
        {project.description}
      </Text>
      <View style={{ marginTop: 12, alignSelf: "flex-start" }}>
        <CategoryBadge value={project.category} />
      </View>
    </View>
  );
}

function EmptyText({ text, color }: { text: string; color: string }) {
  return <Text style={[styles.empty, { color }]}>{text}</Text>;
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  content: { padding: 20, paddingBottom: 60, gap: 20 },
  profile: { alignItems: "center", gap: 8 },
  avatar: { width: 88, height: 88, borderRadius: 999, borderWidth: 1 },
  name: { fontSize: 22, fontFamily: "Inter_700Bold", textAlign: "center", marginTop: 4 },
  rolePill: { paddingHorizontal: 12, paddingVertical: 5, borderRadius: 999 },
  roleText: { fontSize: 12, fontFamily: "Inter_500Medium" },
  metaRow: { flexDirection: "row", alignItems: "center", gap: 5, flexWrap: "wrap", justifyContent: "center" },
  meta: { fontSize: 13, fontFamily: "Inter_400Regular" },
  bio: { fontSize: 14, lineHeight: 21, textAlign: "center", marginTop: 6 },
  chatCta: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderWidth: 1,
    paddingVertical: 12,
  },
  chatCtaText: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  segment: { flexDirection: "row", borderRadius: 12, padding: 4, gap: 4 },
  segItem: { flex: 1, alignItems: "center", paddingVertical: 9, borderRadius: 9 },
  segText: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  perfCard: { borderWidth: 1, padding: 18 },
  projectCard: { borderWidth: 1, padding: 16 },
  projectHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 8 },
  typePill: { paddingHorizontal: 9, paddingVertical: 4, borderRadius: 6 },
  typeText: { fontSize: 11, fontFamily: "Inter_500Medium" },
  projectTitle: { fontSize: 15, fontFamily: "Inter_600SemiBold", marginTop: 12 },
  projectDesc: { fontSize: 13, lineHeight: 19, marginTop: 6 },
  empty: { fontSize: 14, textAlign: "center", paddingVertical: 32, fontFamily: "Inter_400Regular" },
});

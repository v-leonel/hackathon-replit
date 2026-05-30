import { Feather } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  Platform,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { PoliticianCard } from "@/components/PoliticianCard";
import { useColors } from "@/hooks/useColors";
import { useListPoliticians } from "@workspace/api-client-react";

function useDebounced(value: string, delay = 350) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

export default function BrowseScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState("");
  const debounced = useDebounced(query);

  const { data, isLoading, isError, refetch, isRefetching } = useListPoliticians({
    search: debounced || undefined,
  });

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const politicians = data ?? [];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: topPad + 12, borderBottomColor: colors.border }]}>
        <View style={styles.brandRow}>
          <View style={[styles.logo, { backgroundColor: "rgba(59,130,246,0.15)" }]}>
            <Feather name="shield" size={18} color={colors.primary} />
          </View>
          <View>
            <Text style={[styles.title, { color: colors.foreground }]}>PromessaTracker</Text>
            <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
              Transparência e responsabilidade política
            </Text>
          </View>
        </View>

        <View style={[styles.search, { backgroundColor: colors.input, borderColor: colors.border }]}>
          <Feather name="search" size={16} color={colors.mutedForeground} />
          <TextInput
            testID="search-input"
            value={query}
            onChangeText={setQuery}
            placeholder="Buscar por nome, partido ou cargo"
            placeholderTextColor={colors.mutedForeground}
            style={[styles.searchInput, { color: colors.foreground }]}
            returnKeyType="search"
            autoCapitalize="none"
            autoCorrect={false}
          />
          {query.length > 0 && (
            <Feather
              name="x"
              size={16}
              color={colors.mutedForeground}
              onPress={() => setQuery("")}
            />
          )}
        </View>
      </View>

      <FlatList
        data={politicians}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PoliticianCard politician={item} />}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        showsVerticalScrollIndicator={false}
        scrollEnabled={politicians.length > 0}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={refetch}
            tintColor={colors.mutedForeground}
          />
        }
        ListEmptyComponent={
          isLoading ? (
            <View style={{ gap: 12 }}>
              {[0, 1, 2, 3].map((i) => (
                <View
                  key={i}
                  style={[
                    styles.skeleton,
                    { backgroundColor: colors.card, borderColor: colors.cardBorder, borderRadius: colors.radius },
                  ]}
                />
              ))}
            </View>
          ) : isError ? (
            <View style={styles.empty}>
              <Feather name="wifi-off" size={36} color={colors.mutedForeground} />
              <Text style={[styles.emptyTitle, { color: colors.foreground }]}>
                Não foi possível carregar
              </Text>
              <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
                Verifique sua conexão e tente novamente.
              </Text>
              <Text
                onPress={() => refetch()}
                style={[styles.retry, { color: colors.primary, borderColor: colors.primary }]}
              >
                Tentar novamente
              </Text>
            </View>
          ) : (
            <View style={styles.empty}>
              <Feather name="users" size={36} color={colors.mutedForeground} />
              <Text style={[styles.emptyTitle, { color: colors.foreground }]}>
                Nenhum político encontrado
              </Text>
              <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
                Ajuste sua busca e tente novamente.
              </Text>
            </View>
          )
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 20, paddingBottom: 16, borderBottomWidth: 1, gap: 16 },
  brandRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  logo: { width: 40, height: 40, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 19, fontFamily: "Inter_700Bold" },
  subtitle: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 1 },
  search: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 46,
  },
  searchInput: { flex: 1, fontSize: 15, fontFamily: "Inter_400Regular", height: "100%" },
  listContent: { padding: 20, paddingBottom: 120, flexGrow: 1 },
  skeleton: { height: 150, borderWidth: 1, opacity: 0.5 },
  empty: { alignItems: "center", justifyContent: "center", paddingTop: 80, gap: 8 },
  emptyTitle: { fontSize: 16, fontFamily: "Inter_600SemiBold", marginTop: 6 },
  emptyText: { fontSize: 13, fontFamily: "Inter_400Regular", textAlign: "center" },
  retry: {
    marginTop: 12,
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 18,
    paddingVertical: 8,
    overflow: "hidden",
  },
});

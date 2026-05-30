import { Feather } from "@expo/vector-icons";
import { Image } from "expo-image";
import * as Haptics from "expo-haptics";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { KeyboardAvoidingView } from "react-native-keyboard-controller";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";
import {
  useChatWithPolitician,
  useGetPolitician,
  type ChatMessage,
} from "@workspace/api-client-react";

const SUGGESTIONS = [
  "Quais promessas já foram concluídas?",
  "Qual é o índice de confiabilidade?",
  "Quais áreas têm pior desempenho?",
];

export default function ChatScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: politician } = useGetPolitician(id);
  const chat = useChatWithPolitician();

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const send = async (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed || chat.isPending) return;

    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }

    const history = messages;
    const userMsg: ChatMessage = { role: "user", content: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    try {
      const res = await chat.mutateAsync({
        data: { politicianId: id, message: trimmed, history },
      });
      setMessages((prev) => [...prev, { role: "assistant", content: res.reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Não foi possível obter uma resposta da IA agora. Tente novamente em instantes.",
        },
      ]);
    }
  };

  const inverted = [...messages].reverse();

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View
        style={[
          styles.header,
          { paddingTop: topPad + 8, backgroundColor: colors.card, borderBottomColor: colors.border },
        ]}
      >
        <Pressable onPress={() => router.back()} hitSlop={10} style={styles.backBtn}>
          <Feather name="chevron-left" size={26} color={colors.foreground} />
        </Pressable>
        {politician && (
          <Image source={{ uri: politician.photoUrl }} style={styles.headerAvatar} contentFit="cover" />
        )}
        <View style={{ flex: 1 }}>
          <Text style={[styles.headerName, { color: colors.foreground }]} numberOfLines={1}>
            {politician?.name ?? "Assistente"}
          </Text>
          <Text style={[styles.headerSub, { color: colors.mutedForeground }]}>Assistente de IA</Text>
        </View>
        <Feather name="zap" size={18} color={colors.primary} />
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior="padding"
        keyboardVerticalOffset={0}
      >
        <FlatList
          data={inverted}
          inverted
          keyExtractor={(_, i) => String(i)}
          keyboardDismissMode="interactive"
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            chat.isPending ? (
              <View style={[styles.bubble, styles.assistant, { backgroundColor: colors.card }]}>
                <Text style={[styles.typing, { color: colors.mutedForeground }]}>Digitando…</Text>
              </View>
            ) : null
          }
          ListFooterComponent={
            messages.length === 0 ? (
              <View style={styles.welcome}>
                <View style={[styles.welcomeIcon, { backgroundColor: "rgba(59,130,246,0.15)" }]}>
                  <Feather name="message-circle" size={26} color={colors.primary} />
                </View>
                <Text style={[styles.welcomeTitle, { color: colors.foreground }]}>
                  Pergunte sobre {politician?.name ?? "este político"}
                </Text>
                <Text style={[styles.welcomeText, { color: colors.mutedForeground }]}>
                  As respostas usam apenas os dados registrados deste político.
                </Text>
                <View style={{ gap: 8, width: "100%", marginTop: 8 }}>
                  {SUGGESTIONS.map((s) => (
                    <Pressable
                      key={s}
                      testID={`suggestion-${s}`}
                      onPress={() => send(s)}
                      style={({ pressed }) => [
                        styles.suggestion,
                        { borderColor: colors.cardBorder, backgroundColor: colors.card, opacity: pressed ? 0.7 : 1 },
                      ]}
                    >
                      <Text style={[styles.suggestionText, { color: colors.foreground }]}>{s}</Text>
                      <Feather name="arrow-up-right" size={15} color={colors.mutedForeground} />
                    </Pressable>
                  ))}
                </View>
              </View>
            ) : null
          }
          renderItem={({ item }) => {
            const isUser = item.role === "user";
            return (
              <View style={[styles.bubble, isUser ? styles.user : styles.assistant, isUser ? { backgroundColor: colors.primary } : { backgroundColor: colors.card }]}>
                <Text style={[styles.bubbleText, { color: isUser ? colors.primaryForeground : colors.foreground }]}>
                  {item.content}
                </Text>
              </View>
            );
          }}
        />

        <View
          style={[
            styles.inputBar,
            { backgroundColor: colors.card, borderTopColor: colors.border, paddingBottom: bottomPad + 8 },
          ]}
        >
          <TextInput
            testID="chat-input"
            value={input}
            onChangeText={setInput}
            placeholder="Escreva sua pergunta…"
            placeholderTextColor={colors.mutedForeground}
            style={[styles.input, { backgroundColor: colors.input, color: colors.foreground }]}
            multiline
            onSubmitEditing={() => send(input)}
          />
          <Pressable
            testID="chat-send"
            onPress={() => send(input)}
            disabled={!input.trim() || chat.isPending}
            style={({ pressed }) => [
              styles.sendBtn,
              {
                backgroundColor: colors.primary,
                opacity: !input.trim() || chat.isPending ? 0.4 : pressed ? 0.8 : 1,
              },
            ]}
          >
            <Feather name="arrow-up" size={20} color={colors.primaryForeground} />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  backBtn: { padding: 2 },
  headerAvatar: { width: 36, height: 36, borderRadius: 999 },
  headerName: { fontSize: 16, fontFamily: "Inter_600SemiBold" },
  headerSub: { fontSize: 12, fontFamily: "Inter_400Regular" },
  listContent: { padding: 16, gap: 10, flexGrow: 1 },
  bubble: { maxWidth: "82%", paddingHorizontal: 14, paddingVertical: 10, borderRadius: 18 },
  user: { alignSelf: "flex-end", borderBottomRightRadius: 6 },
  assistant: { alignSelf: "flex-start", borderBottomLeftRadius: 6 },
  bubbleText: { fontSize: 15, lineHeight: 21, fontFamily: "Inter_400Regular" },
  typing: { fontSize: 14, fontFamily: "Inter_400Regular", fontStyle: "italic" },
  welcome: { alignItems: "center", paddingTop: 40, paddingHorizontal: 16, gap: 10 },
  welcomeIcon: { width: 56, height: 56, borderRadius: 16, alignItems: "center", justifyContent: "center" },
  welcomeTitle: { fontSize: 17, fontFamily: "Inter_700Bold", textAlign: "center", marginTop: 4 },
  welcomeText: { fontSize: 13, fontFamily: "Inter_400Regular", textAlign: "center", lineHeight: 19 },
  suggestion: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  suggestionText: { fontSize: 14, fontFamily: "Inter_500Medium", flex: 1 },
  inputBar: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 10,
    paddingHorizontal: 14,
    paddingTop: 10,
    borderTopWidth: 1,
  },
  input: {
    flex: 1,
    maxHeight: 120,
    minHeight: 44,
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 12,
    fontSize: 15,
    fontFamily: "Inter_400Regular",
  },
  sendBtn: { width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center" },
});

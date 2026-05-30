import React from "react";
import { StyleSheet, Text, View } from "react-native";

import {
  categoryColors,
  categoryLabels,
  projectStatusColors,
  projectStatusLabels,
  statusColors,
  statusLabels,
} from "@/constants/labels";

type Props = { value: string };

export function StatusBadge({ value }: Props) {
  const tone = statusColors[value] ?? statusColors.sem_evidencias;
  return (
    <View
      style={[styles.badge, { backgroundColor: tone.bg, borderColor: tone.border }]}
    >
      <View style={[styles.dot, { backgroundColor: tone.dot }]} />
      <Text style={[styles.text, { color: tone.text }]}>
        {statusLabels[value] ?? value}
      </Text>
    </View>
  );
}

export function CategoryBadge({ value }: Props) {
  const tone = categoryColors[value] ?? categoryColors.educacao;
  return (
    <View
      style={[styles.badge, { backgroundColor: tone.bg, borderColor: tone.border }]}
    >
      <Text style={[styles.text, { color: tone.text }]}>
        {categoryLabels[value] ?? value}
      </Text>
    </View>
  );
}

export function ProjectStatusBadge({ value }: Props) {
  const tone = projectStatusColors[value] ?? projectStatusColors.proposto;
  return (
    <View
      style={[styles.badge, { backgroundColor: tone.bg, borderColor: tone.border }]}
    >
      <View style={[styles.dot, { backgroundColor: tone.dot }]} />
      <Text style={[styles.text, { color: tone.text }]}>
        {projectStatusLabels[value] ?? value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
  },
  dot: { width: 6, height: 6, borderRadius: 999 },
  text: { fontSize: 11, fontFamily: "Inter_600SemiBold" },
});

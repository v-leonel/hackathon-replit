import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Svg, { Circle } from "react-native-svg";

import { reliabilityColor } from "@/constants/labels";

interface Props {
  score: number;
  size?: number;
  strokeWidth?: number;
}

export function ReliabilityGauge({ score, size = 120, strokeWidth = 8 }: Props) {
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, score));
  const offset = circumference - (clamped / 100) * circumference;
  const color = reliabilityColor(clamped);

  return (
    <View style={{ width: size, height: size, alignItems: "center", justifyContent: "center" }}>
      <Svg width={size} height={size} style={{ transform: [{ rotate: "-90deg" }] }}>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="rgba(255,255,255,0.08)"
          strokeWidth={strokeWidth}
          fill="none"
        />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </Svg>
      <View style={styles.center}>
        <Text style={[styles.score, { color, fontSize: size * 0.26 }]}>{clamped}</Text>
        <Text style={styles.label}>ÍNDICE</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { position: "absolute", alignItems: "center", justifyContent: "center" },
  score: { fontFamily: "Inter_700Bold", fontVariant: ["tabular-nums"] },
  label: {
    fontSize: 9,
    letterSpacing: 1.5,
    color: "#94a3b8",
    fontFamily: "Inter_500Medium",
    marginTop: -2,
  },
});

import React from "react";
import { View, Text } from "react-native";

export default function DiagnosticsBar() {
  return (
    <View className="mt-2">
      <View className="flex-row items-center justify-between mb-1.5">
        <Text className="text-cyan-300 text-[10px] tracking-widest font-bold">MEMORY LOAD</Text>
        <Text className="text-fuchsia-300 text-[10px] font-bold">67%</Text>
      </View>
      <View className="h-2 rounded-full bg-black border border-cyan-500/20 overflow-hidden">
        <View className="h-full w-[67%] bg-cyan-400 rounded-full" />
      </View>
    </View>
  );
}

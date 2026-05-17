import React from "react";
import { View, Text, TouchableOpacity } from "react-native";

export default function FloatingActionButton() {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      className="absolute bottom-32 right-5 px-5 py-3 rounded-3xl border border-cyan-400/40 bg-[#08111d] shadow-lg shadow-cyan-500/20"
    >
      <View className="flex-row items-center gap-3">
        <View className="w-3 h-3 rounded-full bg-cyan-400" />
        <Text className="text-cyan-300 font-black tracking-[6px] text-[11px]">RD</Text>
      </View>
    </TouchableOpacity>
  );
}

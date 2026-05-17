import React from "react";
import { View, Text } from "react-native";

export default function TopBar() {
  return (
    <View className="h-10 border-b border-cyan-500/20 flex-row items-center justify-between px-4 bg-black/40">
      <Text className="text-cyan-200 text-[10px]">12:48</Text>
      <View className="flex-row gap-2">
        <Text className="text-cyan-400 text-[10px]">WiFi</Text>
        <Text className="text-fuchsia-400 text-[10px]">5G</Text>
        <Text className="text-cyan-100 text-[10px]">87%</Text>
      </View>
    </View>
  );
}

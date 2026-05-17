import React from "react";
import { View } from "react-native";

export default function SplitScreenLayout({ topPanel, bottomPanel, fab }) {
  return (
    <View className="flex-1">
      {/* Top Half */}
      <View className="flex-1 px-5 pt-10 bg-[#07111f] relative overflow-hidden">
        {topPanel}
      </View>
      
      {/* Bottom Half */}
      <View className="h-[46%] border-t border-cyan-500/20 bg-[#050b15] px-4 pt-4 pb-6">
        {bottomPanel}
      </View>
      
      {/* Floating Action Button Layer */}
      {fab}
    </View>
  );
}

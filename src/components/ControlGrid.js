import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { GRID_STEPS } from "../constants";

export default function ControlGrid() {
  const [brightness, setBrightness] = useState(5);
  const [volume, setVolume] = useState(3);

  return (
    <View className="flex-row gap-3 my-2">
      {/* BRIGHTNESS DECK */}
      <View className="flex-1 rounded-2xl border border-cyan-500/10 bg-[#091423] p-3 justify-between">
        <View className="flex-row justify-between items-center mb-2">
          <Text className="text-cyan-400 text-[9px] tracking-widest font-bold">BRIGHTNESS</Text>
          <Text className="text-cyan-300 text-[9px] font-mono opacity-60">SYS//0{brightness}</Text>
        </View>
        <View className="flex-row items-end justify-between h-7 px-1">
          {GRID_STEPS.map((step) => (
            <TouchableOpacity
              key={`brt-${step}`}
              activeOpacity={0.7}
              onPress={() => setBrightness(step)}
              style={{ height: `${30 + step * 10}%` }}
              className={`w-[10%] rounded-sm ${
                step <= brightness ? "bg-cyan-400 shadow-sm shadow-cyan-400/50" : "bg-cyan-950/40 border border-cyan-500/10"
              }`}
            />
          ))}
        </View>
      </View>

      {/* VOLUME DECK */}
      <View className="flex-1 rounded-2xl border border-fuchsia-500/10 bg-[#13091d] p-3 justify-between">
        <View className="flex-row justify-between items-center mb-2">
          <Text className="text-fuchsia-400 text-[9px] tracking-widest font-bold">VOLUME</Text>
          <Text className="text-fuchsia-300 text-[9px] font-mono opacity-60">AMP//0{volume}</Text>
        </View>
        <View className="flex-row items-end justify-between h-7 px-1">
          {GRID_STEPS.map((step) => (
            <TouchableOpacity
              key={`vol-${step}`}
              activeOpacity={0.7}
              onPress={() => setVolume(step)}
              style={{ height: `${30 + step * 10}%` }}
              className={`w-[10%] rounded-sm ${
                step <= volume ? "bg-fuchsia-500 shadow-sm shadow-fuchsia-500/50" : "bg-fuchsia-950/40 border border-fuchsia-500/10"
              }`}
            />
          ))}
        </View>
      </View>
    </View>
  );
}

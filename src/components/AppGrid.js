import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { APPS } from "../constants";

export default function AppGrid({ onAppLaunch }) {
  return (
    <>
      {/* Decorative Background Glows */}
      <View className="absolute top-[-20%] left-[-10%] w-64 h-64 rounded-full bg-cyan-400/10 blur-3xl" />
      <View className="absolute bottom-[-10%] right-[-10%] w-64 h-64 rounded-full bg-fuchsia-500/10 blur-3xl" />

      <Text className="text-cyan-400 tracking-[6px] text-[10px] mb-7 font-bold">
        RAM-DAM OS
      </Text>
      
      <View className="flex-row flex-wrap">
        {APPS.map((app) => (
          <TouchableOpacity
            key={app.id}
            activeOpacity={0.85}
            onPress={() => onAppLaunch(app.name)}
            className="items-center mb-6 w-1/4"
          >
            <View 
              style={{ borderColor: app.accent }} 
              className="w-16 h-16 rounded-3xl border bg-[#08111d] items-center justify-center"
            >
              <View 
                style={{ backgroundColor: app.accent }} 
                className="w-7 h-7 rounded-2xl" 
              />
            </View>
            <Text className="text-cyan-100/70 text-[10px] mt-2">
              {app.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </>
  );
}

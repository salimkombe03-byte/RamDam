import React, { useEffect, useRef } from "react";
import { View, Text, Animated, Easing } from "react-native";

export default function DuoWindow({ title, appName, subtitle, colorTheme }) {
  const isFuchsia = colorTheme === "fuchsia";
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(15)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { 
        toValue: 1, duration: 350, easing: Easing.out(Easing.quad), useNativeDriver: true 
      }),
      Animated.timing(slideAnim, { 
        toValue: 0, duration: 350, easing: Easing.out(Easing.quad), useNativeDriver: true 
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  const borderClass = isFuchsia ? "border-fuchsia-500/20" : "border-cyan-500/20";
  const bgClass = isFuchsia ? "bg-[#13091d]" : "bg-[#091423]";
  const textClass = isFuchsia ? "text-fuchsia-300" : "text-cyan-300";
  const innerBg = isFuchsia ? "bg-fuchsia-500/10" : "bg-cyan-500/10";
  const innerBorder = isFuchsia ? "border-fuchsia-400/10" : "border-cyan-400/10";
  const dotColor = isFuchsia ? "bg-fuchsia-400" : "bg-cyan-400";
  const titleColor = isFuchsia ? "text-fuchsia-100" : "text-cyan-100";

  return (
    <Animated.View 
      style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}
      className={`flex-1 rounded-3xl border ${borderClass} ${bgClass} p-3 overflow-hidden`}
    >
      <View className="flex-row items-center justify-between mb-3">
        <Text className={`${textClass} text-[10px] tracking-[2px]`}>{title}</Text>
        <View className={`w-2 h-2 rounded-full ${dotColor}`} />
      </View>
      <View className={`flex-1 rounded-2xl ${innerBg} border ${innerBorder} items-center justify-center`}>
        <Text className={`${titleColor} text-lg font-bold`}>{appName}</Text>
        <Text className={`${titleColor}/40 text-[10px] mt-2`}>{subtitle}</Text>
      </View>
    </Animated.View>
  );
}

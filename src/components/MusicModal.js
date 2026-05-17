import React, { useEffect, useRef } from "react";
import { View, Text, TouchableOpacity, Modal, Animated, Easing } from "react-native";

export default function MusicModal({ visible, onClose }) {
  const spinValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    let animation;
    if (visible) {
      spinValue.setValue(0);
      animation = Animated.loop(
        Animated.timing(spinValue, { 
          toValue: 1, duration: 8000, easing: Easing.linear, useNativeDriver: true 
        })
      );
      animation.start();
    } else {
      if (animation) animation.stop();
    }
    return () => { if (animation) animation.stop(); };
  }, [visible, spinValue]);

  const spin = spinValue.interpolate({ 
    inputRange: [0, 1], outputRange: ["0deg", "360deg"] 
  });

  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <View className="flex-1 items-center justify-center bg-black/80">
        <View className="w-[92%] h-[78%] rounded-[35px] bg-[#08111d] border border-fuchsia-500/30 overflow-hidden shadow-lg shadow-fuchsia-500/20">
          
          {/* Header */}
          <View className="h-14 border-b border-fuchsia-500/20 flex-row items-center justify-between px-5">
            <Text className="text-fuchsia-300 tracking-[4px] text-[11px] font-bold">MUSIC PLAYER</Text>
            <TouchableOpacity onPress={onClose} className="p-2">
              <Text className="text-cyan-300 text-lg">✕</Text>
            </TouchableOpacity>
          </View>

          {/* Body */}
          <View className="flex-1 items-center justify-center px-6">
            <Animated.View 
              style={{ transform: [{ rotate: spin }] }} 
              className="w-48 h-48 rounded-full border-4 border-fuchsia-500/40 items-center justify-center bg-black shadow-lg shadow-fuchsia-500/20"
            >
              <View className="w-24 h-24 rounded-full bg-fuchsia-500/40 items-center justify-center">
                <View className="w-5 h-5 rounded-full bg-cyan-300" />
              </View>
            </Animated.View>
            
            <Text className="text-cyan-200 text-2xl font-bold mt-10">Neon Dreams</Text>
            <Text className="text-fuchsia-300/70 mt-2 text-xs uppercase tracking-widest">RAM-DAM Audio Engine</Text>
            
            <View className="w-full mt-10">
              <View className="h-2 rounded-full bg-black border border-fuchsia-500/20 overflow-hidden">
                <View className="w-[45%] h-full bg-fuchsia-500 rounded-full" />
              </View>
            </View>
            
            <View className="flex-row items-center justify-center gap-8 mt-10 w-full">
              <TouchableOpacity className="w-14 h-14 rounded-full border border-cyan-500/30 items-center justify-center bg-[#0b1627]">
                <Text className="text-cyan-300 text-xl">⏮</Text>
              </TouchableOpacity>
              <TouchableOpacity className="w-20 h-20 rounded-full border border-fuchsia-500/40 items-center justify-center bg-fuchsia-500/20">
                <Text className="text-fuchsia-200 text-3xl">▶</Text>
              </TouchableOpacity>
              <TouchableOpacity className="w-14 h-14 rounded-full border border-cyan-500/30 items-center justify-center bg-[#0b1627]">
                <Text className="text-cyan-300 text-xl">⏭</Text>
              </TouchableOpacity>
            </View>
          </View>

        </View>
      </View>
    </Modal>
  );
}

import React from "react";
import { View, SafeAreaView, StatusBar } from "react-native";

/**
 * ScreenContainer
 * Wraps the entire application screen, ensuring system status bars 
 * and safe area boundaries conform to the dark cyberpunk theme.
 *
 * @param {React.ReactNode} props.children - The primary layout or dashboard screen content.
 * @param {React.ReactNode} props.topBar - The system status/clock header component.
 */
export default function ScreenContainer({ children, topBar }) {
  return (
    <SafeAreaView className="flex-1 bg-black">
      {/* Configure native mobile OS status bar elements */}
      <StatusBar barStyle="light-content" backgroundColor="#020617" />
      
      <View className="flex-1 bg-[#020617]">
        {topBar}
        {children}
      </View>
    </SafeAreaView>
  );
}

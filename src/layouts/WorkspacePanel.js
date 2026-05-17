import React from "react";
import { View } from "react-native";

export default function WorkspacePanel({ header, content }) {
  return (
    <View className="flex-1 justify-between">
      <View className="flex-row items-center justify-between mb-3">
        {header}
      </View>
      {content}
    </View>
  );
}

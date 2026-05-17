import React, { useState } from "react";
import { View, Text, TouchableOpacity, FlatList } from "react-native";

// Clean, barrel-managed imports taking advantage of your new architecture
import { ScreenContainer, SplitScreenLayout, WorkspacePanel } from "./layouts";
import { 
  TopBar, 
  AppGrid, 
  DuoWindow, 
  ControlGrid, 
  DiagnosticsBar, 
  FloatingActionButton, 
  MusicModal 
} from "./components";
import { RECENTS } from "./constants";

export default function RamDamOS() {
  // Global dashboard state
  const [musicOpen, setMusicOpen] = useState(false);
  const [duoMode, setDuoMode] = useState(false);

  return (
    <ScreenContainer topBar={<TopBar />}>
      <SplitScreenLayout
        topPanel={<AppGrid onAppLaunch={(name) => name === "Music" && setMusicOpen(true)} />}
        bottomPanel={
          <WorkspacePanel
            header={
              <>
                <View>
                  <Text className="text-cyan-400 text-[10px] tracking-[4px] font-bold">WORKSPACE</Text>
                  <Text className="text-cyan-100/40 text-[9px] mt-1 uppercase">Adaptive Environment</Text>
                </View>
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => setDuoMode(!duoMode)}
                  className={`px-4 py-2 rounded-full border ${
                    duoMode ? "border-fuchsia-400 bg-fuchsia-500/20" : "border-cyan-500/20 bg-cyan-500/10"
                  }`}
                >
                  <Text className={`text-[9px] tracking-[2px] font-bold ${
                    duoMode ? "text-fuchsia-300" : "text-cyan-300"
                  }`}>
                    {duoMode ? "DUO ACTIVE" : "DUO MODE"}
                  </Text>
                </TouchableOpacity>
              </>
            }
            content={
              duoMode ? (
                // Duo Mode View
                <View className="flex-1 flex-row gap-3">
                  <DuoWindow title="WINDOW A" appName="Chrome" subtitle="Live Workspace" colorTheme="cyan" />
                  <DuoWindow title="WINDOW B" appName="YouTube" subtitle="Parallel Session" colorTheme="fuchsia" />
                </View>
              ) : (
                // Standard Workspace View
                <View className="flex-1 justify-between">
                  <View>
                    <FlatList
                      data={RECENTS}
                      keyExtractor={(item) => item.id}
                      horizontal
                      showsHorizontalScrollIndicator={false}
                      contentContainerStyle={{ paddingRight: 20 }}
                      renderItem={({ item }) => (
                        <TouchableOpacity 
                          activeOpacity={0.9} 
                          className="w-32 mr-3 rounded-3xl border border-cyan-500/20 bg-[#091423] p-3"
                        >
                          <View className="h-14 rounded-2xl bg-cyan-500/10 border border-cyan-400/10" />
                          <Text className="text-cyan-200 text-[11px] mt-2 font-bold">{item.name}</Text>
                          <Text className="text-cyan-100/40 text-[9px] mt-0.5">Swipe ↑ promote</Text>
                        </TouchableOpacity>
                      )}
                    />
                  </View>
                  <ControlGrid />
                  <DiagnosticsBar />
                </View>
              )
            }
          />
        }
        fab={<FloatingActionButton />}
      />

      {/* System-level Modals */}
      <MusicModal visible={musicOpen} onClose={() => setMusicOpen(false)} />
    </ScreenContainer>
  );
}

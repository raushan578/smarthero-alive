import React from "react";
import { SafeAreaView } from "react-native";
import { SmartHeroGallery } from "../components/SmartHeroGallery";

export const ExperienceScreen = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <SmartHeroGallery />
    </SafeAreaView>
  );
};
// navigation/NavigationRouter.ts

import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import {
  createNativeStackNavigator,
  NativeStackNavigationOptions,
} from "@react-navigation/native-stack";

import type { RootStackParamList } from "./NavigationRouterProps";
import FullscreenGallery from "../features/gallery/screens/FullscreenGallery";
import { ExperienceScreen } from "../features/gallery/screens/ExperienceScreen";

const Stack = createNativeStackNavigator<RootStackParamList>();

export const NavigationRouter: React.FC = () => {
  const screenOptions: NativeStackNavigationOptions = {
    headerShown: false,
    fullScreenGestureEnabled: true,
  };

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="ExperienceScreen"
        screenOptions={screenOptions}
      >
        <Stack.Screen
          name="ExperienceScreen"
          component={ExperienceScreen}
        />

        <Stack.Screen
          name="FullscreenGallery"
          component={FullscreenGallery}
          options={{
            presentation: "modal",
            animation: "fade_from_bottom",
            gestureEnabled: true,
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
// navigation/NavigationRouter.ts

import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import {
  createNativeStackNavigator,
} from "@react-navigation/native-stack";

import type { RootStackParamList } from "./NavigationRouterProps";
import { ExperienceScreen } from "../features/gallery/screens/ExperienceScreen";
import { FullscreenGallery } from "../features/gallery/screens/FullscreenGallery";

const Stack = createNativeStackNavigator<RootStackParamList>();

export const NavigationRouter: React.FC = () => {

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="ExperienceScreen"
        screenOptions={{
        fullScreenGestureEnabled: true,
      }}
      >
        <Stack.Screen
          name="ExperienceScreen"
          component={ExperienceScreen}
          options={{
          headerShown: false,
        }}
        />

        <Stack.Screen
          name="FullscreenGallery"
          component={FullscreenGallery
          }
          options={{
            presentation: "modal",
            animation: "fade_from_bottom",
            gestureEnabled: true,
            headerShown:false
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
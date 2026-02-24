import React from 'react';
import { StatusBar, useColorScheme, View } from 'react-native';
// import { GestureHandlerRootView } from "react-native-gesture-handler";
// import { SafeAreaProvider } from "react-native-safe-area-context";
import { NavigationRouter } from './src/navigation/NavigationRouter';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    // <GestureHandlerRootView style={{ flex: 1 }}>
    // <SafeAreaProvider>
    <View style={{ flex: 1, backgroundColor: isDarkMode ? '#000' : '#fff' }}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <NavigationRouter />
    </View>
    // </SafeAreaProvider>
    // </GestureHandlerRootView>
  );
}

export default App;

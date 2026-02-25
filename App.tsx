// import React from 'react';
// import { StatusBar, useColorScheme, View } from 'react-native';
// import { GestureHandlerRootView } from "react-native-gesture-handler";
// import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
// import { NavigationRouter } from './src/navigation/NavigationRouter';

// function App() {
//   const isDarkMode = useColorScheme() === 'dark';

//   return (
//     <GestureHandlerRootView style={{ flex: 1 }}>
//       <SafeAreaView style={{ flex: 1 }} edges={['top', 'bottom']}>
//       <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
//       <NavigationRouter />
//      </SafeAreaView>
//     </GestureHandlerRootView>
//   );
// }

// export default App;

import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const App = () => {
  return (
    <View>
      <Text>App</Text>
    </View>
  )
}

export default App

const styles = StyleSheet.create({})
// import React from "react";
// import {
//   View,
//   FlatList,
//   Dimensions,
//   Image,
// } from "react-native";
// import Video from "react-native-video";
// import { RouteProp } from "@react-navigation/native";
// import { PageLayout } from '../types/types';

// const { width, height } = Dimensions.get("window");

// export const FullscreenGallery = ({ route }: any) => {
//   const { pages } = route.params;

//   const allItems = pages.flatMap(p => [
//     p.left,
//     p.rightTop,
//     p.rightBottom,
//   ]);

//   return (
//     <FlatList
//       data={allItems}
//       horizontal
//       pagingEnabled
//       keyExtractor={(_, i) => i.toString()}
//       renderItem={({ item }) => (
//         <View
//           style={{
//             width,
//             height,
//             justifyContent: "center",
//             alignItems: "center",
//             backgroundColor: "#000",
//           }}
//         >
//           {item.type === "image" ? (
//             <Image
//               source={{ uri: item.src }}
//               resizeMode="contain"
//               style={{ width, height }}
//             />
//           ) : (
//             <Video
//               source={{ uri: item.src }}
//               controls
//               resizeMode="contain"
//               style={{ width, height }}
//             />
//           )}
//         </View>
//       )}
//     />
//   );
// };

import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const FullscreenGallery = () => {
  return (
    <View>
      <Text>FullscreenGallery</Text>
    </View>
  )
}

export default FullscreenGallery

const styles = StyleSheet.create({})
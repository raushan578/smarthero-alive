// import React, { useState, memo } from "react";
// import {
//   View,
//   Image,
//   StyleSheet,
//   Pressable,
//   ActivityIndicator,
//   Text,
// } from "react-native";
// // import Video from "react-native-video";
// import { GalleryItem } from '../types/types';
// import {
//   buildImageSources,
//   buildVideoSources,
// } from "../../../utils/cdn";

// type Props = {
//   item: GalleryItem;
//   isVisible: boolean;
//   onPress: () => void;
// };

// const MediaTileComponent = ({ item, isVisible, onPress }: Props) => {
//   const [useOriginal, setUseOriginal] = useState(false);
//   const [videoError, setVideoError] = useState(false);

//   if (item.type === "image") {
//     const src = buildImageSources(item.src);

//     return (
//       <Pressable style={styles.container} onPress={onPress}>
//         <Image
//           source={{
//             uri: useOriginal ? src.original : src.processed,
//           }}
//           resizeMode="cover"
//           onError={() => setUseOriginal(true)}
//           style={styles.media}
//         />
//       </Pressable>
//     );
//   }

//   const video = buildVideoSources(item.src);

//   return (
//     <Pressable style={styles.container} onPress={onPress}>
//       {videoError && (
//         <Pressable
//           style={styles.retry}
//           onPress={() => setVideoError(false)}
//         >
//           <Text style={{ color: "#fff" }}>Tap to retry</Text>
//         </Pressable>
//       )}

//       <Video
//         source={{
//           uri: useOriginal
//             ? video.videoOriginal
//             : video.videoProcessed,
//         }}
//         poster={video.posterProcessed}
//         posterResizeMode="cover"
//         paused={!isVisible}
//         repeat
//         resizeMode="cover"
//         onError={() => {
//           if (!useOriginal) setUseOriginal(true);
//           else setVideoError(true);
//         }}
//         style={styles.media}
//       />
//     </Pressable>
//   );
// };

// export const MediaTile = memo(MediaTileComponent);

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     overflow: "hidden",
//     borderRadius: 12,
//   },
//   media: {
//     width: "100%",
//     height: "100%",
//   },
//   retry: {
//     position: "absolute",
//     zIndex: 10,
//     backgroundColor: "rgba(0,0,0,0.5)",
//     width: "100%",
//     height: "100%",
//     justifyContent: "center",
//     alignItems: "center",
//   },
// });
import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const MediaTile = () => {
  return (
    <View>
      <Text>MediaTile</Text>
    </View>
  )
}

export default MediaTile

const styles = StyleSheet.create({})
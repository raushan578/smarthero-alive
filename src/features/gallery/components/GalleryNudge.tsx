import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";

type Props = {
  onPress: () => void;
};

export const GalleryNudge = ({ onPress }: Props) => (
  <Pressable style={styles.container} onPress={onPress}>
    <Text style={{ color: "#fff", fontSize: 18 }}>›</Text>
  </Pressable>
);

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    right: 10,
    top: "45%",
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 10,
    borderRadius: 20,
  },
});
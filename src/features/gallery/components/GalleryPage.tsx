import React, { memo } from "react";
import { View, StyleSheet, Dimensions } from "react-native";
import { PageLayout } from "../types/types";
import { MediaTile } from "./MediaTile";

const { width } = Dimensions.get("window");

type Props = {
  page: PageLayout;
  isVisible: boolean;
  onPressItem: (item: any) => void;
};

const GalleryPageComponent = ({
  page,
  isVisible,
  onPressItem,
}: Props) => {
  return (
    <View style={[styles.page, { width }]}>
      <View style={styles.left}>
        <MediaTile
          item={page.left}
          isVisible={isVisible}
          onPress={() => onPressItem(page.left)}
        />
      </View>

      <View style={styles.right}>
        <View style={styles.half}>
          <MediaTile
            item={page.rightTop}
            isVisible={isVisible}
            onPress={() => onPressItem(page.rightTop)}
          />
        </View>
        <View style={styles.half}>
          <MediaTile
            item={page.rightBottom}
            isVisible={isVisible}
            onPress={() => onPressItem(page.rightBottom)}
          />
        </View>
      </View>
    </View>
  );
};

export const GalleryPage = memo(GalleryPageComponent);

const styles = StyleSheet.create({
  page: {
    flexDirection: "row",
    padding: 12,
    gap: 8,
  },
  left: {
    flex: 1,
  },
  right: {
    flex: 1,
    justifyContent: "space-between",
  },
  half: {
    flex: 1,
    marginBottom: 8,
  },
});
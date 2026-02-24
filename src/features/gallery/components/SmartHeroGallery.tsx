import React, { useRef, useState } from "react";
import {
  View,
  FlatList,
  ActivityIndicator,
  Text,
} from "react-native";
import { useGallery } from "../hooks/useGallery";
import { useViewablePlayback } from "../hooks/useViewablePlayback";
import { usePrefetch } from "../hooks/usePrefetch";
import { GalleryPage } from "./GalleryPage";
import { GalleryNudge } from "./GalleryNudge";
import { PageIndicator } from "./PageIndicator";
import { useNavigation } from "@react-navigation/native";

export const SmartHeroGallery = () => {
  const { pages, loading, error } = useGallery();
  const { visibleIndex, viewabilityConfig, onViewableItemsChanged } =
    useViewablePlayback();

  usePrefetch(pages, visibleIndex);

  const flatRef = useRef<FlatList>(null);
  const navigation = useNavigation();
  const [nudgeHidden, setNudgeHidden] = useState(false);

  if (loading) return <ActivityIndicator />;
  if (error) return <Text>Error loading gallery</Text>;

  return (
    <View>
      <FlatList
        ref={flatRef}
        data={pages}
        horizontal
        pagingEnabled
        keyExtractor={(_, i) => i.toString()}
        renderItem={({ item, index }) => (
          <GalleryPage
            page={item}
            isVisible={index === visibleIndex}
            onPressItem={(media) =>
              navigation.navigate("FullscreenGallery", {
                media,
                pages,
              })
            }
          />
        )}
        onViewableItemsChanged={
          onViewableItemsChanged.current
        }
        viewabilityConfig={viewabilityConfig}
        showsHorizontalScrollIndicator={false}
      />

      {!nudgeHidden && visibleIndex === 0 && (
        <GalleryNudge
          onPress={() => {
            flatRef.current?.scrollToIndex({
              index: 1,
              animated: true,
            });
            setNudgeHidden(true);
          }}
        />
      )}

      <PageIndicator
        total={pages.length}
        current={visibleIndex}
      />
    </View>
  );
};
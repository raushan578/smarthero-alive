import { useRef, useState } from "react";
import { ViewToken } from "react-native";

export const useViewablePlayback = () => {
  const [visibleIndex, setVisibleIndex] = useState(0);

  const viewabilityConfig = {
    viewAreaCoveragePercentThreshold: 60,
  };

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0) {
        setVisibleIndex(viewableItems[0].index ?? 0);
      }
    }
  );

  return {
    visibleIndex,
    viewabilityConfig,
    onViewableItemsChanged,
  };
};
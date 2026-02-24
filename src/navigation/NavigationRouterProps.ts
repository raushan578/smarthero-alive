import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { GalleryItem, PageLayout } from '../features/gallery/types/types';

/**
 * Root Stack Param List
 */
export type RootStackParamList = {
  ExperienceScreen: undefined;


  FullscreenGallery: {
    media?: GalleryItem;      
    pages: PageLayout[];
  };
};

/**
 * Navigation Prop Helper
 */
export type NavigationProps<
  T extends keyof RootStackParamList
> = NativeStackNavigationProp<RootStackParamList, T>;

/**
 * Route Prop Helper
 */
export type RouteProps<
  T extends keyof RootStackParamList
> = RouteProp<RootStackParamList, T>;
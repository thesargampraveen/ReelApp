import React, {useState, useRef, useCallback} from 'react';
import {View, FlatList, Dimensions, StatusBar} from 'react-native';
import {RouteProp, useRoute} from '@react-navigation/native';
import {RootStackParamList} from '../navigation/AppNavigator';
import ReelCardSimple from '../components/reels/ReelCardSimple';
import {ReelData} from '../constants/data';
import {globalStyles} from '../styles/globalStyles';

type ReelPlayerScreenRouteProp = RouteProp<RootStackParamList, 'ReelPlayer'>;

const {height: SCREEN_HEIGHT} = Dimensions.get('window');

const ReelPlayerScreenSimple: React.FC = () => {
  const route = useRoute<ReelPlayerScreenRouteProp>();
  const {reels, initialIndex} = route.params;
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const flatListRef = useRef<FlatList>(null);

  const onViewableItemsChanged = useCallback(
    ({viewableItems}: any) => {
      if (viewableItems.length > 0) {
        const newIndex = viewableItems[0].index;
        setCurrentIndex(newIndex);
      }
    },
    [],
  );

  const viewabilityConfig = {
    itemVisiblePercentThreshold: 50,
  };

  const renderReelCard = ({item, index}: {item: ReelData; index: number}) => (
    <ReelCardSimple
      reel={item}
      isActive={index === currentIndex}
      onVideoLoad={() => {
        // Handle video load if needed
      }}
    />
  );

  const getItemLayout = (data: any, index: number) => ({
    length: SCREEN_HEIGHT,
    offset: SCREEN_HEIGHT * index,
    index,
  });

  return (
    <View style={globalStyles.container}>
      <StatusBar hidden />
      <FlatList
        ref={flatListRef}
        data={reels}
        renderItem={renderReelCard}
        keyExtractor={item => item.id}
        pagingEnabled
        vertical
        showsVerticalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        getItemLayout={getItemLayout}
        initialScrollIndex={initialIndex}
        decelerationRate="fast"
        snapToAlignment="start"
        bounces={false}
        removeClippedSubviews={false}
        onScrollToIndexFailed={(info) => {
          console.log('Scroll to index failed:', info);
          setTimeout(() => {
            flatListRef.current?.scrollToIndex({index: info.index, animated: false});
          }, 100);
        }}
      />
    </View>
  );
};

export default ReelPlayerScreenSimple;
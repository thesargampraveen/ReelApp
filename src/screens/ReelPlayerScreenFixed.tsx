import React, {useState, useRef, useCallback, useEffect} from 'react';
import {
  View,
  FlatList,
  Dimensions,
  StatusBar,
  StyleSheet,
  TouchableOpacity,
  Text,
} from 'react-native';
import {RouteProp, useRoute, useNavigation} from '@react-navigation/native';
import {RootStackParamList} from '../navigation/AppNavigator';
import ReelCardWorking from '../components/reels/ReelCardWorking';
import {ReelData} from '../constants/data';

type ReelPlayerScreenRouteProp = RouteProp<RootStackParamList, 'ReelPlayer'>;

const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get('window');

const ReelPlayerScreenFixed: React.FC = () => {
  const route = useRoute<ReelPlayerScreenRouteProp>();
  const navigation = useNavigation();
  const {reels, initialIndex} = route.params;
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const flatListRef = useRef<FlatList>(null);

  const onViewableItemsChanged = useCallback(
    ({viewableItems}: any) => {
      if (viewableItems.length > 0) {
        const newIndex = viewableItems[0].index;
        if (newIndex !== currentIndex) {
          console.log('Current video index changed to:', newIndex);
          setCurrentIndex(newIndex);
        }
      }
    },
    [currentIndex],
  );

  const viewabilityConfig = {
    itemVisiblePercentThreshold: 50,
    waitForInteraction: false,
  };

  const renderReelCard = ({item, index}: {item: ReelData; index: number}) => {
    console.log(`Rendering reel card ${index}: ${item.username}`);
    return (
      <ReelCardWorking
        reel={item}
        isActive={index === currentIndex}
        onVideoLoad={() => {
          console.log(`Video loaded for index ${index}`);
        }}
      />
    );
  };

  const getItemLayout = (data: any, index: number) => ({
    length: SCREEN_HEIGHT,
    offset: SCREEN_HEIGHT * index,
    index,
  });

  const handleBackPress = () => {
    navigation.goBack();
  };

  useEffect(() => {
    console.log('ReelPlayerScreenFixed mounted with:', {
      reelsCount: reels.length,
      initialIndex,
      screenHeight: SCREEN_HEIGHT,
    });
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar hidden />
      
      {/* Back Button */}
      <TouchableOpacity 
        style={styles.backButton} 
        onPress={handleBackPress}
        activeOpacity={0.8}>
        <Text style={styles.backIcon}>←</Text>
      </TouchableOpacity>

      {/* Video Indicator */}
      <View style={styles.indicator}>
        <Text style={styles.indicatorText}>
          {currentIndex + 1} / {reels.length}
        </Text>
      </View>
      
      <FlatList
        ref={flatListRef}
        data={reels}
        renderItem={renderReelCard}
        keyExtractor={item => item.id}
        pagingEnabled={true}
        vertical={true}
        showsVerticalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        getItemLayout={getItemLayout}
        initialScrollIndex={initialIndex}
        decelerationRate="fast"
        snapToAlignment="start"
        bounces={false}
        scrollEventThrottle={16}
        removeClippedSubviews={false}
        onScrollToIndexFailed={(info) => {
          console.log('Scroll to index failed:', info);
          // Fallback: scroll to the closest available index
          const wait = new Promise(resolve => setTimeout(resolve, 500));
          wait.then(() => {
            flatListRef.current?.scrollToIndex({
              index: Math.min(info.index, reels.length - 1),
              animated: false,
            });
          });
        }}
        onMomentumScrollEnd={(event) => {
          const offsetY = event.nativeEvent.contentOffset.y;
          const newIndex = Math.round(offsetY / SCREEN_HEIGHT);
          console.log('Scroll ended at index:', newIndex);
          if (newIndex !== currentIndex && newIndex >= 0 && newIndex < reels.length) {
            setCurrentIndex(newIndex);
          }
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 100,
  },
  backIcon: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  indicator: {
    position: 'absolute',
    top: 50,
    right: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    zIndex: 100,
  },
  indicatorText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
});

export default ReelPlayerScreenFixed;
import React, {useState, useRef, useCallback, useEffect} from 'react';
import {
  View,
  FlatList,
  Dimensions,
  StatusBar,
  StyleSheet,
  TouchableOpacity,
  Text,
  Animated,
} from 'react-native';
import {RouteProp, useRoute, useNavigation} from '@react-navigation/native';
import {RootStackParamList} from '../navigation/AppNavigator';
import ReelCardWorking from '../components/reels/ReelCardWorking';
import {ReelData} from '../constants/data';

type ReelPlayerScreenRouteProp = RouteProp<RootStackParamList, 'ReelPlayer'>;

const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get('window');

const ReelPlayerScreenEnhanced: React.FC = () => {
  const route = useRoute<ReelPlayerScreenRouteProp>();
  const navigation = useNavigation();
  const {reels, initialIndex} = route.params;
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [isLoading, setIsLoading] = useState(true);
  const flatListRef = useRef<FlatList>(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Fade in animation
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
    
    setTimeout(() => setIsLoading(false), 500);
  }, [fadeAnim]);

  const onViewableItemsChanged = useCallback(
    ({viewableItems}: any) => {
      if (viewableItems.length > 0) {
        const newIndex = viewableItems[0].index;
        if (newIndex !== currentIndex) {
          setCurrentIndex(newIndex);
        }
      }
    },
    [currentIndex],
  );

  const viewabilityConfig = {
    itemVisiblePercentThreshold: 80,
    waitForInteraction: false,
  };

  const renderReelCard = ({item, index}: {item: ReelData; index: number}) => (
    <ReelCardWorking
      reel={item}
      isActive={index === currentIndex}
      onVideoLoad={() => {
        if (index === initialIndex && isLoading) {
          setIsLoading(false);
        }
      }}
    />
  );

  const getItemLayout = (data: any, index: number) => ({
    length: SCREEN_HEIGHT,
    offset: SCREEN_HEIGHT * index,
    index,
  });

  const handleBackPress = () => {
    navigation.goBack();
  };

  const renderHeader = () => (
    <View style={styles.header}>
      <TouchableOpacity 
        style={styles.backButton} 
        onPress={handleBackPress}
        activeOpacity={0.8}>
        <Text style={styles.backIcon}>←</Text>
      </TouchableOpacity>
      
      <View style={styles.headerInfo}>
        <Text style={styles.headerTitle}>Reels</Text>
        <Text style={styles.headerSubtitle}>
          {currentIndex + 1} of {reels.length}
        </Text>
      </View>
      
      <TouchableOpacity style={styles.moreButton} activeOpacity={0.8}>
        <Text style={styles.moreIcon}>⋯</Text>
      </TouchableOpacity>
    </View>
  );

  const renderIndicators = () => (
    <View style={styles.indicatorContainer}>
      {reels.map((_, index) => (
        <View
          key={index}
          style={[
            styles.indicator,
            index === currentIndex && styles.activeIndicator,
          ]}
        />
      ))}
    </View>
  );

  return (
    <Animated.View style={[styles.container, {opacity: fadeAnim}]}>
      <StatusBar hidden />
      
      {renderHeader()}
      {renderIndicators()}
      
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
        overScrollMode="never"
        removeClippedSubviews={false}
        maxToRenderPerBatch={1}
        windowSize={3}
        initialNumToRender={3}
        onScrollToIndexFailed={(info) => {
          console.log('Scroll to index failed:', info);
          setTimeout(() => {
            flatListRef.current?.scrollToIndex({index: info.index, animated: false});
          }, 100);
        }}
      />

      {/* Loading Overlay */}
      {isLoading && (
        <View style={styles.loadingOverlay}>
          <View style={styles.loadingSpinner}>
            <Text style={styles.loadingText}>Loading...</Text>
          </View>
        </View>
      )}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    position: 'absolute',
    top: 50,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    zIndex: 100,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerInfo: {
    alignItems: 'center',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 12,
    marginTop: 2,
  },
  moreButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  moreIcon: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  indicatorContainer: {
    position: 'absolute',
    top: 110,
    left: 20,
    flexDirection: 'column',
    zIndex: 100,
  },
  indicator: {
    width: 3,
    height: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    marginVertical: 2,
    borderRadius: 2,
  },
  activeIndicator: {
    backgroundColor: '#ff3040',
    width: 4,
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  loadingSpinner: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 30,
    paddingVertical: 20,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  loadingText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ReelPlayerScreenEnhanced;
import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
  Dimensions,
  ImageBackground,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../navigation/AppNavigator';
import {DUMMY_REELS, ReelData} from '../constants/data';

const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get('window');

type HomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Home'
>;

const HomeScreenSimple: React.FC = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();

  const handleReelPress = (index: number) => {
    navigation.navigate('ReelPlayer', {
      reels: DUMMY_REELS,
      initialIndex: index,
    });
  };

  const formatCount = (count: number): string => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    } else if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return count.toString();
  };

  const renderReelThumbnail = ({
    item,
    index,
  }: {
    item: ReelData;
    index: number;
  }) => (
    <TouchableOpacity
      style={[styles.reelCard, index === 0 && styles.firstCard]}
      onPress={() => handleReelPress(index)}
      activeOpacity={0.9}>
      <ImageBackground 
        source={{uri: item.thumbnail}} 
        style={styles.thumbnailImage}
        imageStyle={styles.thumbnailImageStyle}>
        
        {/* Gradient Overlay */}
        <View style={styles.gradientOverlay} />
        
        {/* Play Icon */}
        <View style={styles.playIconContainer}>
          <View style={styles.playIcon}>
            <Text style={styles.playIconText}>▶</Text>
          </View>
        </View>

        {/* Bottom Content */}
        <View style={styles.thumbnailContent}>
          <View style={styles.userInfo}>
            <View style={styles.avatarContainer}>
              <Text style={styles.avatarText}>{item.username[0].toUpperCase()}</Text>
            </View>
            <Text style={styles.thumbnailUsername}>@{item.username}</Text>
          </View>
          
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statIcon}>❤️</Text>
              <Text style={styles.statText}>{formatCount(item.likesCount)}</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statIcon}>💬</Text>
              <Text style={styles.statText}>{formatCount(item.commentsCount)}</Text>
            </View>
          </View>
        </View>

        {/* Trending Badge */}
        {index === 0 && (
          <View style={styles.trendingBadge}>
            <Text style={styles.trendingText}>🔥 TRENDING</Text>
          </View>
        )}
      </ImageBackground>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Background with gradient */}
      <View style={styles.backgroundGradient} />
      
      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <View style={styles.titleContainer}>
              <Text style={styles.headerTitle}>Reels</Text>
              <View style={styles.titleUnderline} />
            </View>
            <View style={styles.headerIcons}>
              <TouchableOpacity style={styles.iconButton}>
                <Text style={styles.icon}>📷</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.iconButton}>
                <Text style={styles.icon}>🔍</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Section Title */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Trending Now</Text>
          <Text style={styles.sectionSubtitle}>Discover amazing content ✨</Text>
        </View>

        {/* Reels List */}
        <FlatList
          data={DUMMY_REELS}
          renderItem={renderReelThumbnail}
          keyExtractor={item => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.reelsList}
          snapToInterval={SCREEN_WIDTH * 0.7}
          decelerationRate="fast"
          snapToAlignment="start"
        />

        {/* Bottom Section */}
        <View style={styles.bottomSection}>
          <TouchableOpacity style={styles.createButton}>
            <View style={styles.createButtonContent}>
              <Text style={styles.createIcon}>+</Text>
              <Text style={styles.createText}>Create Reel</Text>
            </View>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  backgroundGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#000',
    opacity: 1,
  },
  safeArea: {
    flex: 1,
    zIndex: 1,
  },
  header: {
    paddingHorizontal: 25,
    paddingTop: 20,
    paddingBottom: 15,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  titleContainer: {
    alignItems: 'flex-start',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 36,
    fontWeight: '900',
    letterSpacing: -1,
  },
  titleUnderline: {
    width: 50,
    height: 4,
    backgroundColor: '#ff3040',
    marginTop: 6,
    borderRadius: 2,
  },
  headerIcons: {
    flexDirection: 'row',
    gap: 18,
  },
  iconButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  icon: {
    fontSize: 22,
  },
  sectionHeader: {
    paddingHorizontal: 25,
    paddingTop: 25,
    paddingBottom: 20,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 6,
    letterSpacing: -0.8,
  },
  sectionSubtitle: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: 0.3,
  },
  reelsList: {
    paddingHorizontal: 25,
    paddingBottom: 25,
  },
  reelCard: {
    width: SCREEN_WIDTH * 0.68,
    height: 320,
    marginRight: 20,
    borderRadius: 28,
    overflow: 'hidden',
    elevation: 15,
    shadowColor: '#ff3040',
    shadowOffset: {width: 0, height: 8},
    shadowOpacity: 0.3,
    shadowRadius: 15,
  },
  firstCard: {
    transform: [{scale: 1.05}],
    elevation: 20,
    shadowOpacity: 0.4,
    shadowRadius: 20,
  },
  thumbnailImage: {
    flex: 1,
    justifyContent: 'space-between',
  },
  thumbnailImageStyle: {
    borderRadius: 28,
  },
  gradientOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
    borderRadius: 28,
  },
  playIconContainer: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{translateX: -35}, {translateY: -35}],
  },
  playIcon: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  playIconText: {
    fontSize: 24,
    color: '#000',
    marginLeft: 4,
    fontWeight: 'bold',
  },
  thumbnailContent: {
    padding: 20,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatarContainer: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#ff3040',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.8)',
  },
  avatarText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  thumbnailUsername: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 15,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  statIcon: {
    fontSize: 14,
    marginRight: 5,
  },
  statText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
  trendingBadge: {
    position: 'absolute',
    top: 20,
    right: 20,
    backgroundColor: '#ff3040',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 18,
    elevation: 8,
  },
  trendingText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 0.8,
  },
  bottomSection: {
    paddingHorizontal: 25,
    paddingBottom: 40,
    paddingTop: 20,
  },
  createButton: {
    borderRadius: 30,
    overflow: 'hidden',
    elevation: 12,
  },
  createButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    paddingHorizontal: 40,
    backgroundColor: '#ff3040',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  createIcon: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    marginRight: 12,
  },
  createText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});

export default HomeScreenSimple;
import React, {useRef, useEffect} from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  SafeAreaView,
  StyleSheet,
  Dimensions,
  ImageBackground,
  Animated,
  ScrollView,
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

const HomeScreen: React.FC = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  
  // Animation references
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const backgroundAnim = useRef(new Animated.Value(0)).current;
  const floatingAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Start animations when component mounts
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();

    // Background color animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(backgroundAnim, {
          toValue: 1,
          duration: 3000,
          useNativeDriver: false,
        }),
        Animated.timing(backgroundAnim, {
          toValue: 0,
          duration: 3000,
          useNativeDriver: false,
        }),
      ])
    ).start();

    // Floating animation for background elements
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatingAnim, {
          toValue: 1,
          duration: 4000,
          useNativeDriver: true,
        }),
        Animated.timing(floatingAnim, {
          toValue: 0,
          duration: 4000,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Pulse animation for trending badge
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const handleReelPress = (index: number) => {
    navigation.navigate('ReelPlayer', {
      reels: DUMMY_REELS,
      initialIndex: index,
    });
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

  const formatCount = (count: number): string => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    } else if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return count.toString();
  };

  const backgroundColorInterpolation = backgroundAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['#000000', '#1a0033'],
  });

  const floatingY = floatingAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -20],
  });

  return (
    <Animated.View style={[styles.container, {backgroundColor: backgroundColorInterpolation}]}>
      {/* Animated Background Elements */}
      <View style={styles.backgroundContainer}>
        {/* Gradient Background */}
        <View style={styles.gradientBackground} />
        
        {/* Floating Circles */}
        <Animated.View 
          style={[
            styles.floatingCircle, 
            styles.circle1,
            {transform: [{translateY: floatingY}]}
          ]} 
        />
        <Animated.View 
          style={[
            styles.floatingCircle, 
            styles.circle2,
            {transform: [{translateY: floatingY.interpolate({
              inputRange: [0, -20],
              outputRange: [0, 15],
            })}]}
          ]} 
        />
        <Animated.View 
          style={[
            styles.floatingCircle, 
            styles.circle3,
            {transform: [{translateY: floatingY.interpolate({
              inputRange: [0, -20],
              outputRange: [0, -30],
            })}]}
          ]} 
        />
        
        {/* Mesh Gradient Overlay */}
        <View style={styles.meshGradient} />
        
        {/* Animated Particles */}
        <View style={styles.particlesContainer}>
          {[...Array(8)].map((_, i) => (
            <Animated.View
              key={i}
              style={[
                styles.particle,
                {
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  opacity: fadeAnim,
                  transform: [{
                    translateY: floatingAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0, -50 * Math.random()],
                    })
                  }]
                }
              ]}
            />
          ))}
        </View>
      </View>

      <SafeAreaView style={styles.safeArea}>
        {/* Animated Header */}
        <Animated.View 
          style={[
            styles.header, 
            {
              opacity: fadeAnim,
              transform: [{translateY: slideAnim}]
            }
          ]}>
          <View style={styles.headerContent}>
            <View style={styles.titleContainer}>
              <Text style={styles.headerTitle}>Reels</Text>
              <Animated.View 
                style={[
                  styles.titleUnderline,
                  {
                    width: backgroundAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [40, 60],
                    })
                  }
                ]} 
              />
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
        </Animated.View>

        {/* Animated Section Title */}
        <Animated.View 
          style={[
            styles.sectionHeader,
            {
              opacity: fadeAnim,
              transform: [{translateY: slideAnim}]
            }
          ]}>
          <Animated.Text 
            style={[
              styles.sectionTitle,
              {
                color: backgroundAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: ['#ffffff', '#ff6b9d'],
                })
              }
            ]}>
            Trending Now
          </Animated.Text>
          <Text style={styles.sectionSubtitle}>Discover amazing content ✨</Text>
        </Animated.View>

        {/* Animated Reels List */}
        <Animated.View 
          style={{
            opacity: fadeAnim,
            transform: [{translateY: slideAnim}]
          }}>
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
        </Animated.View>

        {/* Animated Bottom Section */}
        <Animated.View 
          style={[
            styles.bottomSection,
            {
              opacity: fadeAnim,
              transform: [{translateY: slideAnim}]
            }
          ]}>
          <TouchableOpacity style={styles.createButton}>
            <Animated.View 
              style={[
                styles.createButtonContent,
                {
                  backgroundColor: backgroundAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['#ff3040', '#ff6b9d'],
                  })
                }
              ]}>
              <Text style={styles.createIcon}>+</Text>
              <Text style={styles.createText}>Create Reel</Text>
            </Animated.View>
          </TouchableOpacity>
        </Animated.View>

        {/* Floating Action Elements */}
        <Animated.View 
          style={[
            styles.floatingElements,
            {
              opacity: fadeAnim,
              transform: [{translateY: floatingY}]
            }
          ]}>
          <View style={styles.floatingIcon}>
            <Text style={styles.floatingIconText}>🎬</Text>
          </View>
        </Animated.View>
      </SafeAreaView>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  
  // =============================================
  // ANIMATED BACKGROUND STYLES
  // =============================================
  backgroundContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 0,
  },
  gradientBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'radial-gradient(circle at 20% 50%, #ff3040 0%, transparent 50%), radial-gradient(circle at 80% 20%, #ff6b9d 0%, transparent 50%), radial-gradient(circle at 40% 80%, #9c27b0 0%, transparent 50%)',
    backgroundColor: 'rgba(255, 48, 64, 0.1)',
  },
  meshGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(45deg, rgba(255,48,64,0.1) 0%, rgba(156,39,176,0.1) 50%, rgba(255,107,157,0.1) 100%)',
    backgroundColor: 'rgba(255, 48, 64, 0.05)',
  },
  
  // Floating Circles
  floatingCircle: {
    position: 'absolute',
    borderRadius: 1000,
    opacity: 0.1,
  },
  circle1: {
    width: 200,
    height: 200,
    backgroundColor: '#ff3040',
    top: '10%',
    left: '-10%',
  },
  circle2: {
    width: 150,
    height: 150,
    backgroundColor: '#ff6b9d',
    top: '60%',
    right: '-5%',
  },
  circle3: {
    width: 100,
    height: 100,
    backgroundColor: '#9c27b0',
    top: '30%',
    left: '60%',
  },
  
  // Animated Particles
  particlesContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  particle: {
    position: 'absolute',
    width: 4,
    height: 4,
    backgroundColor: '#ff6b9d',
    borderRadius: 2,
    opacity: 0.6,
  },
  
  // =============================================
  // MAIN CONTENT STYLES
  // =============================================
  safeArea: {
    flex: 1,
    zIndex: 1,
  },
  header: {
    paddingHorizontal: 25,
    paddingTop: 20,
    paddingBottom: 15,
    backgroundColor: 'transparent',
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
    textShadowColor: 'rgba(255, 48, 64, 0.5)',
    textShadowOffset: {width: 0, height: 2},
    textShadowRadius: 10,
  },
  titleUnderline: {
    height: 4,
    backgroundColor: '#ff3040',
    marginTop: 6,
    borderRadius: 2,
    shadowColor: '#ff3040',
    shadowOffset: {width: 0, height: 0},
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 5,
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
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 6},
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  icon: {
    fontSize: 22,
  },
  
  // Section Header
  sectionHeader: {
    paddingHorizontal: 25,
    paddingTop: 25,
    paddingBottom: 20,
  },
  sectionTitle: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 6,
    letterSpacing: -0.8,
    textShadowColor: 'rgba(255, 107, 157, 0.5)',
    textShadowOffset: {width: 0, height: 2},
    textShadowRadius: 8,
  },
  sectionSubtitle: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: 0.3,
  },
  
  // Reels List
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
    elevation: 20,
    shadowColor: '#ff3040',
    shadowOffset: {width: 0, height: 12},
    shadowOpacity: 0.4,
    shadowRadius: 20,
  },
  firstCard: {
    transform: [{scale: 1.08}],
    elevation: 25,
    shadowOpacity: 0.6,
    shadowRadius: 25,
    shadowColor: '#ff6b9d',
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
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 8},
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 12,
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
    shadowColor: '#ff3040',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.6,
    shadowRadius: 8,
    elevation: 8,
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
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: {width: 1, height: 1},
    textShadowRadius: 4,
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
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  statIcon: {
    fontSize: 14,
    marginRight: 5,
  },
  statText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: {width: 1, height: 1},
    textShadowRadius: 2,
  },
  trendingBadge: {
    position: 'absolute',
    top: 20,
    right: 20,
    backgroundColor: '#ff3040',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 18,
    shadowColor: '#ff3040',
    shadowOffset: {width: 0, height: 6},
    shadowOpacity: 0.6,
    shadowRadius: 12,
    elevation: 10,
  },
  trendingText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 0.8,
  },
  
  // Bottom Section
  bottomSection: {
    paddingHorizontal: 25,
    paddingBottom: 40,
    paddingTop: 20,
  },
  createButton: {
    borderRadius: 30,
    overflow: 'hidden',
    shadowColor: '#ff3040',
    shadowOffset: {width: 0, height: 8},
    shadowOpacity: 0.6,
    shadowRadius: 16,
    elevation: 15,
  },
  createButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
    paddingHorizontal: 40,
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
  
  // Floating Elements
  floatingElements: {
    position: 'absolute',
    top: '70%',
    right: 30,
  },
  floatingIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 107, 157, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 107, 157, 0.4)',
    shadowColor: '#ff6b9d',
    shadowOffset: {width: 0, height: 8},
    shadowOpacity: 0.6,
    shadowRadius: 16,
    elevation: 12,
  },
  floatingIconText: {
    fontSize: 24,
  },
});

export default HomeScreen;
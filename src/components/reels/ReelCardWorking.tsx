import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Dimensions,
  StyleSheet,
  Animated,
  Alert,
} from 'react-native';
import Video, {VideoRef} from 'react-native-video';
import {ReelData} from '../../constants/data';
import {VideoPlaybackManager} from '../../utils/videoUtils';
import {globalStyles, COLORS} from '../../styles/globalStyles';

interface ReelCardProps {
  reel: ReelData;
  isActive: boolean;
  onVideoLoad?: () => void;
}

const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get('window');

const ReelCardWorking: React.FC<ReelCardProps> = ({reel, isActive, onVideoLoad}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [showControls, setShowControls] = useState(true);
  
  const videoRef = useRef<VideoRef>(null);
  const videoManager = VideoPlaybackManager.getInstance();
  const likeAnim = useRef(new Animated.Value(1)).current;
  const controlsAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    videoManager.registerVideo(reel.id, () => {
      setIsPlaying(false);
    });

    return () => {
      videoManager.unregisterVideo(reel.id);
    };
  }, [reel.id, videoManager]);

  useEffect(() => {
    if (isActive && !hasError) {
      setIsPlaying(true);
      videoManager.setCurrentPlayingVideo(reel.id);
      hideControlsAfterDelay();
    } else {
      setIsPlaying(false);
    }
  }, [isActive, reel.id, videoManager, hasError]);

  const hideControlsAfterDelay = () => {
    setTimeout(() => {
      Animated.timing(controlsAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
      setShowControls(false);
    }, 2000);
  };

  const showControlsTemporarily = () => {
    setShowControls(true);
    Animated.timing(controlsAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
    hideControlsAfterDelay();
  };

  const handleVideoPress = () => {
    if (hasError) {
      Alert.alert('Video Error', 'Unable to play this video. Please try another one.');
      return;
    }

    if (isPlaying) {
      setIsPlaying(false);
      videoManager.pauseCurrentVideo();
    } else {
      setIsPlaying(true);
      videoManager.setCurrentPlayingVideo(reel.id);
    }
    showControlsTemporarily();
  };

  const handleLikePress = () => {
    setIsLiked(!isLiked);
    
    Animated.sequence([
      Animated.timing(likeAnim, {
        toValue: 1.3,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(likeAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleLoad = (data: any) => {
    console.log('Video loaded successfully:', data);
    setIsLoading(false);
    setHasError(false);
    onVideoLoad?.();
  };

  const handleError = (error: any) => {
    console.error('Video error:', error);
    setHasError(true);
    setIsLoading(false);
    Alert.alert('Video Error', 'Failed to load video. Using fallback image.');
  };

  const handleLoadStart = () => {
    console.log('Video load started for:', reel.videoUrl);
    setIsLoading(true);
  };

  const formatCount = (count: number): string => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    } else if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return count.toString();
  };

  return (
    <View style={styles.container}>
      {!hasError ? (
        <Video
          ref={videoRef}
          source={{uri: reel.videoUrl}}
          style={styles.video}
          resizeMode="cover"
          repeat
          paused={!isPlaying}
          muted={false}
          onLoad={handleLoad}
          onError={handleError}
          onLoadStart={handleLoadStart}
          poster={reel.thumbnail}
          posterResizeMode="cover"
          controls={false}
          playInBackground={false}
          playWhenInactive={false}
        />
      ) : (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Video unavailable</Text>
          <Text style={styles.errorSubtext}>Tap to retry</Text>
        </View>
      )}

      {/* Gradient Overlays */}
      <View style={globalStyles.topGradient} />
      <View style={globalStyles.bottomGradient} />

      <TouchableWithoutFeedback onPress={handleVideoPress}>
        <View style={globalStyles.overlay}>
          {/* Play/Pause Button */}
          {(!isPlaying || showControls) && (
            <Animated.View style={[globalStyles.playButtonContainer, {opacity: controlsAnim}]}>
              <View style={globalStyles.playButton}>
                <Text style={globalStyles.playButtonText}>
                  {isPlaying ? '⏸' : '▶'}
                </Text>
              </View>
            </Animated.View>
          )}

          {/* Loading Indicator */}
          {isLoading && (
            <View style={styles.loadingContainer}>
              <Text style={styles.loadingText}>Loading...</Text>
            </View>
          )}

          {/* Bottom Content */}
          <View style={styles.bottomContent}>
            <View style={styles.leftContent}>
              <View style={globalStyles.userContainer}>
                <View style={globalStyles.avatar}>
                  <Text style={globalStyles.avatarText}>
                    {reel.username[0].toUpperCase()}
                  </Text>
                </View>
                <Text style={globalStyles.username}>@{reel.username}</Text>
                <TouchableOpacity style={globalStyles.followButton}>
                  <Text style={globalStyles.followText}>Follow</Text>
                </TouchableOpacity>
              </View>
              <Text style={globalStyles.description}>{reel.description}</Text>
              
              <View style={globalStyles.hashtagContainer}>
                <Text style={globalStyles.hashtag}>#reels</Text>
                <Text style={globalStyles.hashtag}>#trending</Text>
              </View>
            </View>

            {/* Right Actions */}
            <View style={globalStyles.rightSection}>
              <Animated.View style={{transform: [{scale: likeAnim}]}}>
                <TouchableOpacity
                  style={globalStyles.actionButton}
                  onPress={handleLikePress}
                  activeOpacity={0.8}>
                  <View style={[globalStyles.actionIconContainer, isLiked && globalStyles.likedBackground]}>
                    <Text style={[globalStyles.actionIcon, isLiked && globalStyles.likedIcon]}>
                      {isLiked ? '❤️' : '🤍'}
                    </Text>
                  </View>
                  <Text style={globalStyles.actionText}>
                    {formatCount(reel.likesCount + (isLiked ? 1 : 0))}
                  </Text>
                </TouchableOpacity>
              </Animated.View>

              <TouchableOpacity style={globalStyles.actionButton} activeOpacity={0.8}>
                <View style={globalStyles.actionIconContainer}>
                  <Text style={globalStyles.actionIcon}>💬</Text>
                </View>
                <Text style={globalStyles.actionText}>
                  {formatCount(reel.commentsCount)}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity style={globalStyles.actionButton} activeOpacity={0.8}>
                <View style={globalStyles.actionIconContainer}>
                  <Text style={globalStyles.actionIcon}>📤</Text>
                </View>
                <Text style={globalStyles.actionText}>Share</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    backgroundColor: COLORS.black,
  },
  video: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.black,
  },
  errorText: {
    color: COLORS.primaryText,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  errorSubtext: {
    color: COLORS.secondaryText,
    fontSize: 14,
  },
  loadingContainer: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{translateX: -40}, {translateY: -20}],
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  loadingText: {
    color: COLORS.primaryText,
    fontSize: 16,
    fontWeight: '600',
  },
  bottomContent: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    paddingBottom: 40,
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  leftContent: {
    flex: 1,
    marginRight: 15,
  },
});

export default ReelCardWorking;
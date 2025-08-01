import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Dimensions,
  StyleSheet,
  Animated,
} from 'react-native';
import Video, {VideoRef} from 'react-native-video';
import {ReelData} from '../../constants/data';
import {VideoPlaybackManager} from '../../utils/videoUtils';

interface ReelCardProps {
  reel: ReelData;
  isActive: boolean;
  onVideoLoad?: () => void;
}

const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get('window');

const ReelCardVideo: React.FC<ReelCardProps> = ({reel, isActive, onVideoLoad}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  
  const videoRef = useRef<VideoRef>(null);
  const videoManager = VideoPlaybackManager.getInstance();
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const likeAnim = useRef(new Animated.Value(1)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    videoManager.registerVideo(reel.id, () => {
      setIsPlaying(false);
    });

    return () => {
      videoManager.unregisterVideo(reel.id);
    };
  }, [reel.id, videoManager]);

  useEffect(() => {
    if (isActive) {
      setIsPlaying(true);
      videoManager.setCurrentPlayingVideo(reel.id);
      hideControlsAfterDelay();
    } else {
      setIsPlaying(false);
    }
  }, [isActive, reel.id, videoManager]);

  const hideControlsAfterDelay = () => {
    setTimeout(() => {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
      setShowControls(false);
    }, 3000);
  };

  const showControlsTemporarily = () => {
    setShowControls(true);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
    hideControlsAfterDelay();
  };

  const handleVideoPress = () => {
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
    
    // Animate like button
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

  const handleProgress = (data: any) => {
    const progressPercent = data.currentTime / duration;
    setProgress(progressPercent);
    
    Animated.timing(progressAnim, {
      toValue: progressPercent,
      duration: 100,
      useNativeDriver: false,
    }).start();
  };

  const handleLoad = (data: any) => {
    setDuration(data.duration);
    onVideoLoad?.();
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
      <Video
        ref={videoRef}
        source={{uri: reel.videoUrl}}
        style={styles.video}
        resizeMode="cover"
        repeat
        paused={!isPlaying}
        muted={false}
        onLoad={handleLoad}
        onProgress={handleProgress}
        onError={(error) => console.error('Video error:', error)}
        poster={reel.thumbnail}
        posterResizeMode="cover"
      />

      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        <View style={styles.progressBackground}>
          <Animated.View 
            style={[
              styles.progressBar,
              {
                width: progressAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: ['0%', '100%'],
                }),
              },
            ]} 
          />
        </View>
      </View>

      <TouchableWithoutFeedback onPress={handleVideoPress}>
        <View style={styles.overlay}>
          {/* Top Gradient */}
          <View style={styles.topGradient} />
          
          {/* Bottom Gradient */}
          <View style={styles.bottomGradient} />

          {/* Play/Pause Button */}
          {!isPlaying && (
            <Animated.View style={[styles.playButtonContainer, {opacity: fadeAnim}]}>
              <View style={styles.playButton}>
                <Text style={styles.playButtonText}>▶</Text>
              </View>
            </Animated.View>
          )}

          {/* Bottom Content */}
          <View style={styles.bottomContent}>
            <View style={styles.leftContent}>
              <View style={styles.userContainer}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>
                    {reel.username[0].toUpperCase()}
                  </Text>
                </View>
                <Text style={styles.username}>@{reel.username}</Text>
                <TouchableOpacity style={styles.followButton}>
                  <Text style={styles.followText}>Follow</Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.description}>{reel.description}</Text>
              
              {/* Hashtags */}
              <View style={styles.hashtagContainer}>
                <Text style={styles.hashtag}>#reels</Text>
                <Text style={styles.hashtag}>#trending</Text>
                <Text style={styles.hashtag}>#viral</Text>
              </View>
            </View>

            {/* Right Actions */}
            <View style={styles.rightActions}>
              <Animated.View style={{transform: [{scale: likeAnim}]}}>
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={handleLikePress}
                  activeOpacity={0.8}>
                  <View style={[styles.actionIconContainer, isLiked && styles.likedBackground]}>
                    <Text style={[styles.actionIcon, isLiked && styles.likedIcon]}>
                      {isLiked ? '❤️' : '🤍'}
                    </Text>
                  </View>
                  <Text style={styles.actionText}>
                    {formatCount(reel.likesCount + (isLiked ? 1 : 0))}
                  </Text>
                </TouchableOpacity>
              </Animated.View>

              <TouchableOpacity style={styles.actionButton} activeOpacity={0.8}>
                <View style={styles.actionIconContainer}>
                  <Text style={styles.actionIcon}>💬</Text>
                </View>
                <Text style={styles.actionText}>
                  {formatCount(reel.commentsCount)}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.actionButton} activeOpacity={0.8}>
                <View style={styles.actionIconContainer}>
                  <Text style={styles.actionIcon}>📤</Text>
                </View>
                <Text style={styles.actionText}>Share</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.actionButton} activeOpacity={0.8}>
                <View style={styles.actionIconContainer}>
                  <Text style={styles.actionIcon}>🎵</Text>
                </View>
                <Text style={styles.actionText}>Sound</Text>
              </TouchableOpacity>

              {/* Rotating Music Disc */}
              <View style={styles.musicDisc}>
                <View style={styles.musicDiscInner}>
                  <Text style={styles.musicNote}>🎵</Text>
                </View>
              </View>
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
    backgroundColor: '#000',
  },
  video: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
  progressContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  progressBackground: {
    height: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  progressBar: {
    height: 3,
    backgroundColor: '#ff3040',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'space-between',
  },
  topGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 150,
    backgroundColor: 'linear-gradient(180deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 100%)',
  },
  bottomGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 200,
    backgroundColor: 'linear-gradient(0deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 100%)',
  },
  playButtonContainer: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{translateX: -35}, {translateY: -35}],
  },
  playButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  playButtonText: {
    fontSize: 24,
    color: '#000',
    marginLeft: 4,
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
  userContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#ff3040',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    borderWidth: 2,
    borderColor: '#fff',
  },
  avatarText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  username: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 12,
  },
  followButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  followText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  description: {
    color: '#fff',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 8,
  },
  hashtagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  hashtag: {
    color: '#87CEEB',
    fontSize: 14,
    marginRight: 8,
    fontWeight: '500',
  },
  rightActions: {
    alignItems: 'center',
  },
  actionButton: {
    alignItems: 'center',
    marginBottom: 20,
  },
  actionIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  likedBackground: {
    backgroundColor: 'rgba(255, 48, 64, 0.2)',
  },
  actionIcon: {
    fontSize: 20,
  },
  likedIcon: {
    color: '#ff3040',
  },
  actionText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
  },
  musicDisc: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    borderWidth: 2,
    borderColor: '#fff',
  },
  musicDiscInner: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  musicNote: {
    fontSize: 8,
  },
});

export default ReelCardVideo;
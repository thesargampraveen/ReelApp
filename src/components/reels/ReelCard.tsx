import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Dimensions,
} from 'react-native';
import Video, {VideoRef} from 'react-native-video';
import {ReelData} from '../../constants/data';
import {globalStyles} from '../../styles/globalStyles';
import {VideoPlaybackManager} from '../../utils/videoUtils';

interface ReelCardProps {
  reel: ReelData;
  isActive: boolean;
  onVideoLoad?: () => void;
}

const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get('window');

const ReelCard: React.FC<ReelCardProps> = ({reel, isActive, onVideoLoad}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const videoRef = useRef<VideoRef>(null);
  const videoManager = VideoPlaybackManager.getInstance();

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
    } else {
      setIsPlaying(false);
    }
  }, [isActive, reel.id, videoManager]);

  const handleVideoPress = () => {
    if (isPlaying) {
      setIsPlaying(false);
      videoManager.pauseCurrentVideo();
    } else {
      setIsPlaying(true);
      videoManager.setCurrentPlayingVideo(reel.id);
    }
  };

  const handleLikePress = () => {
    setIsLiked(!isLiked);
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
    <View style={globalStyles.reelContainer}>
      <Video
        ref={videoRef}
        source={{uri: reel.videoUrl}}
        style={globalStyles.videoPlayer}
        resizeMode="cover"
        repeat
        paused={!isPlaying}
        muted={false}
        onLoad={onVideoLoad}
        onError={(error) => console.error('Video error:', error)}
      />

      <TouchableWithoutFeedback onPress={handleVideoPress}>
        <View style={globalStyles.overlay}>
          <View style={{flex: 1}} />
          
          <View style={globalStyles.bottomSection}>
            <Text style={globalStyles.username}>@{reel.username}</Text>
            <Text style={globalStyles.description}>{reel.description}</Text>
          </View>

          <View style={globalStyles.rightSection}>
            <TouchableOpacity
              style={globalStyles.actionButton}
              onPress={handleLikePress}
              activeOpacity={0.7}>
              <Text
                style={[
                  globalStyles.actionIcon,
                  {fontSize: 28, color: isLiked ? '#ff3040' : '#fff'},
                ]}>
                {isLiked ? '❤️' : '🤍'}
              </Text>
              <Text style={globalStyles.actionText}>
                {formatCount(reel.likesCount + (isLiked ? 1 : 0))}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={globalStyles.actionButton}
              activeOpacity={0.7}>
              <Text style={[globalStyles.actionIcon, {fontSize: 28}]}>💬</Text>
              <Text style={globalStyles.actionText}>
                {formatCount(reel.commentsCount)}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={globalStyles.actionButton}
              activeOpacity={0.7}>
              <Text style={[globalStyles.actionIcon, {fontSize: 28}]}>📤</Text>
              <Text style={globalStyles.actionText}>Share</Text>
            </TouchableOpacity>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </View>
  );
};

export default ReelCard;
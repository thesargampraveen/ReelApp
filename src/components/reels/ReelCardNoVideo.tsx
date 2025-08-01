import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Image,
  Dimensions,
} from 'react-native';
import {ReelData} from '../../constants/data';

const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get('window');

interface ReelCardProps {
  reel: ReelData;
  isActive: boolean;
}

const ReelCardNoVideo: React.FC<ReelCardProps> = ({reel, isActive}) => {
  const [isLiked, setIsLiked] = useState(false);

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
    <View style={{
      width: SCREEN_WIDTH,
      height: SCREEN_HEIGHT,
      position: 'relative',
    }}>
      <Image
        source={{uri: reel.thumbnail}}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          bottom: 0,
          right: 0,
        }}
        resizeMode="cover"
      />

      <TouchableWithoutFeedback>
        <View style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          justifyContent: 'space-between',
        }}>
          <View style={{flex: 1}} />
          
          <View style={{
            position: 'absolute',
            bottom: 100,
            left: 20,
            right: 80,
          }}>
            <Text style={{
              color: '#fff',
              fontSize: 16,
              fontWeight: 'bold',
              marginBottom: 8,
            }}>@{reel.username}</Text>
            <Text style={{
              color: '#fff',
              fontSize: 14,
              lineHeight: 20,
            }}>{reel.description}</Text>
          </View>

          <View style={{
            position: 'absolute',
            right: 15,
            bottom: 100,
            alignItems: 'center',
          }}>
            <TouchableOpacity
              style={{
                alignItems: 'center',
                marginBottom: 20,
              }}
              onPress={handleLikePress}
              activeOpacity={0.7}>
              <Text
                style={{
                  fontSize: 28,
                  color: isLiked ? '#ff3040' : '#fff',
                }}>
                {isLiked ? '❤️' : '🤍'}
              </Text>
              <Text style={{
                color: '#fff',
                fontSize: 12,
                marginTop: 4,
              }}>
                {formatCount(reel.likesCount + (isLiked ? 1 : 0))}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={{
                alignItems: 'center',
                marginBottom: 20,
              }}
              activeOpacity={0.7}>
              <Text style={{fontSize: 28}}>💬</Text>
              <Text style={{
                color: '#fff',
                fontSize: 12,
                marginTop: 4,
              }}>
                {formatCount(reel.commentsCount)}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={{
                alignItems: 'center',
                marginBottom: 20,
              }}
              activeOpacity={0.7}>
              <Text style={{fontSize: 28}}>📤</Text>
              <Text style={{
                color: '#fff',
                fontSize: 12,
                marginTop: 4,
              }}>Share</Text>
            </TouchableOpacity>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </View>
  );
};

export default ReelCardNoVideo;
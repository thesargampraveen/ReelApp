import {StyleSheet, Dimensions} from 'react-native';

export const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get('window');

// Color Palette for Instagram Reels
export const COLORS = {
  // Primary Colors
  black: '#000000',
  white: '#FFFFFF',
  reelRed: '#FF3040',
  reelPink: '#FF6B9D',
  
  // Video UI Colors
  overlay: 'rgba(0, 0, 0, 0.4)',
  overlayDark: 'rgba(0, 0, 0, 0.7)',
  overlayLight: 'rgba(0, 0, 0, 0.2)',
  
  // Action Colors
  liked: '#FF3040',
  heart: '#FF1744',
  comment: '#FFFFFF',
  share: '#FFFFFF',
  music: '#FFEB3B',
  
  // Text Colors
  primaryText: '#FFFFFF',
  secondaryText: 'rgba(255, 255, 255, 0.8)',
  mutedText: 'rgba(255, 255, 255, 0.6)',
  hashtagBlue: '#87CEEB',
  
  // Button Colors
  followButton: 'rgba(255, 255, 255, 0.2)',
  actionBg: 'rgba(255, 255, 255, 0.15)',
  actionBgActive: 'rgba(255, 48, 64, 0.2)',
  
  // Gradient Colors
  topGradient: 'rgba(0, 0, 0, 0.6)',
  bottomGradient: 'rgba(0, 0, 0, 0.8)',
  playButtonBg: 'rgba(255, 255, 255, 0.95)',
};

export const globalStyles = StyleSheet.create({
  // ===============================
  // CONTAINER STYLES
  // ===============================
  container: {
    flex: 1,
    backgroundColor: COLORS.black,
  },
  fullScreen: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
  },
  centerContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  // ===============================
  // VIDEO REEL CONTAINER
  // ===============================
  reelContainer: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    position: 'relative',
    backgroundColor: COLORS.black,
  },
  
  // ===============================
  // VIDEO PLAYER STYLES
  // ===============================
  videoPlayer: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    backgroundColor: COLORS.black,
  },
  
  // Video Progress Bar
  progressContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 4,
    zIndex: 100,
  },
  progressBackground: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  progressBar: {
    height: 4,
    backgroundColor: COLORS.reelRed,
    borderRadius: 2,
  },
  
  // ===============================
  // OVERLAY SYSTEM
  // ===============================
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'space-between',
  },
  
  // Gradient Overlays
  topGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 150,
    backgroundColor: COLORS.topGradient,
  },
  bottomGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 250,
    backgroundColor: COLORS.bottomGradient,
  },
  
  // ===============================
  // PLAY BUTTON STYLES
  // ===============================
  playButtonContainer: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{translateX: -40}, {translateY: -40}],
    zIndex: 50,
  },
  playButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.playButtonBg,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.black,
    shadowOffset: {width: 0, height: 8},
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 12,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  playButtonText: {
    fontSize: 28,
    color: COLORS.black,
    marginLeft: 4,
    fontWeight: 'bold',
  },
  
  // ===============================
  // CONTENT SECTIONS
  // ===============================
  bottomSection: {
    position: 'absolute',
    bottom: 120,
    left: 20,
    right: 100,
    zIndex: 10,
  },
  rightSection: {
    position: 'absolute',
    right: 15,
    bottom: 120,
    alignItems: 'center',
    zIndex: 10,
  },
  
  // ===============================
  // USER INFO STYLES
  // ===============================
  userContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.reelRed,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    borderWidth: 3,
    borderColor: COLORS.white,
    shadowColor: COLORS.black,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  avatarText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  username: {
    color: COLORS.primaryText,
    fontSize: 17,
    fontWeight: 'bold',
    marginRight: 12,
    textShadowColor: COLORS.overlayDark,
    textShadowOffset: {width: 1, height: 1},
    textShadowRadius: 3,
  },
  followButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: COLORS.followButton,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    shadowColor: COLORS.black,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  followText: {
    color: COLORS.primaryText,
    fontSize: 13,
    fontWeight: '700',
  },
  
  // ===============================
  // TEXT STYLES
  // ===============================
  description: {
    color: COLORS.primaryText,
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 10,
    textShadowColor: COLORS.overlayDark,
    textShadowOffset: {width: 1, height: 1},
    textShadowRadius: 2,
  },
  hashtagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
  },
  hashtag: {
    color: COLORS.hashtagBlue,
    fontSize: 15,
    marginRight: 12,
    fontWeight: '600',
    textShadowColor: COLORS.overlayDark,
    textShadowOffset: {width: 1, height: 1},
    textShadowRadius: 2,
  },
  
  // ===============================
  // ACTION BUTTONS
  // ===============================
  actionButton: {
    alignItems: 'center',
    marginBottom: 25,
  },
  actionIconContainer: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: COLORS.actionBg,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    shadowColor: COLORS.black,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  likedBackground: {
    backgroundColor: COLORS.actionBgActive,
    borderColor: COLORS.liked,
  },
  actionIcon: {
    fontSize: 22,
    color: COLORS.primaryText,
  },
  likedIcon: {
    color: COLORS.liked,
  },
  actionText: {
    color: COLORS.primaryText,
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'center',
    textShadowColor: COLORS.overlayDark,
    textShadowOffset: {width: 1, height: 1},
    textShadowRadius: 2,
  },
  
  // ===============================
  // MUSIC DISC ANIMATION
  // ===============================
  musicDisc: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#2C2C2E',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
    borderWidth: 3,
    borderColor: COLORS.white,
    shadowColor: COLORS.black,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 10,
  },
  musicDiscInner: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.black,
    justifyContent: 'center',
    alignItems: 'center',
  },
  musicNote: {
    fontSize: 10,
    color: COLORS.music,
  },
  
  // ===============================
  // LOADING STATES
  // ===============================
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
    paddingHorizontal: 40,
    paddingVertical: 25,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    shadowColor: COLORS.black,
    shadowOffset: {width: 0, height: 8},
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 12,
  },
  loadingText: {
    color: COLORS.primaryText,
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
  
  // ===============================
  // UTILITY STYLES
  // ===============================
  shadow: {
    shadowColor: COLORS.black,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  smallShadow: {
    shadowColor: COLORS.black,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  textShadow: {
    textShadowColor: COLORS.overlayDark,
    textShadowOffset: {width: 1, height: 1},
    textShadowRadius: 2,
  },
});

// ===============================
// HOME SCREEN STYLES
// ===============================
export const homeStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.black,
  },
  safeArea: {
    flex: 1,
  },
  
  // Header Styles
  header: {
    paddingHorizontal: 25,
    paddingTop: 20,
    paddingBottom: 15,
    backgroundColor: COLORS.black,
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
    color: COLORS.primaryText,
    fontSize: 34,
    fontWeight: 'bold',
    letterSpacing: -0.8,
  },
  titleUnderline: {
    width: 45,
    height: 4,
    backgroundColor: COLORS.reelRed,
    marginTop: 6,
    borderRadius: 2,
  },
  headerIcons: {
    flexDirection: 'row',
    gap: 18,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.25)',
    shadowColor: COLORS.black,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  icon: {
    fontSize: 20,
  },
  
  // Section Header
  sectionHeader: {
    paddingHorizontal: 25,
    paddingTop: 25,
    paddingBottom: 20,
  },
  sectionTitle: {
    color: COLORS.primaryText,
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 6,
    letterSpacing: -0.5,
  },
  sectionSubtitle: {
    color: COLORS.secondaryText,
    fontSize: 15,
    fontWeight: '500',
    letterSpacing: 0.2,
  },
  
  // Reels List
  reelsList: {
    paddingHorizontal: 25,
    paddingBottom: 25,
  },
  reelCard: {
    width: SCREEN_WIDTH * 0.68,
    height: 300,
    marginRight: 18,
    borderRadius: 24,
    overflow: 'hidden',
    elevation: 12,
    shadowColor: COLORS.black,
    shadowOffset: {width: 0, height: 8},
    shadowOpacity: 0.4,
    shadowRadius: 16,
  },
  firstCard: {
    transform: [{scale: 1.08}],
    elevation: 16,
    shadowOpacity: 0.5,
    shadowRadius: 20,
  },
  thumbnailImage: {
    flex: 1,
    justifyContent: 'space-between',
  },
  thumbnailImageStyle: {
    borderRadius: 24,
  },
  gradientOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
    borderRadius: 24,
  },
  
  // Play Icon
  playIconContainer: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{translateX: -30}, {translateY: -30}],
  },
  playIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.black,
    shadowOffset: {width: 0, height: 6},
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 10,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  playIconText: {
    fontSize: 22,
    color: COLORS.black,
    marginLeft: 4,
    fontWeight: 'bold',
  },
  
  // Thumbnail Content
  thumbnailContent: {
    padding: 18,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatarContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.reelRed,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    borderWidth: 2,
    borderColor: COLORS.white,
    shadowColor: COLORS.black,
    shadowOffset: {width: 0, height: 3},
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  avatarText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  thumbnailUsername: {
    color: COLORS.primaryText,
    fontSize: 15,
    fontWeight: '700',
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: {width: 1, height: 1},
    textShadowRadius: 3,
  },
  
  // Stats Container
  statsContainer: {
    flexDirection: 'row',
    gap: 15,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.25)',
  },
  statIcon: {
    fontSize: 14,
    marginRight: 5,
  },
  statText: {
    color: COLORS.primaryText,
    fontSize: 12,
    fontWeight: '700',
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: {width: 1, height: 1},
    textShadowRadius: 2,
  },
  
  // Trending Badge
  trendingBadge: {
    position: 'absolute',
    top: 18,
    right: 18,
    backgroundColor: COLORS.reelRed,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    shadowColor: COLORS.black,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  trendingText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  
  // Bottom Section
  bottomSection: {
    paddingHorizontal: 25,
    paddingBottom: 40,
    paddingTop: 15,
  },
  createButton: {
    borderRadius: 28,
    overflow: 'hidden',
    shadowColor: COLORS.black,
    shadowOffset: {width: 0, height: 6},
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 10,
  },
  createButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    paddingHorizontal: 35,
    backgroundColor: COLORS.reelRed,
  },
  createIcon: {
    color: COLORS.white,
    fontSize: 22,
    fontWeight: 'bold',
    marginRight: 10,
  },
  createText: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  
  // Additional Video-Focused Styles
  videoThumbnail: {
    position: 'relative',
    overflow: 'hidden',
    borderRadius: 24,
  },
  videoOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
  },
  videoIndicator: {
    position: 'absolute',
    top: 15,
    left: 15,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  videoIndicatorText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: '600',
  },
  durationBadge: {
    position: 'absolute',
    bottom: 15,
    right: 15,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  durationText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: '600',
  },
});
// Learn more https://docs.expo.io/guides/customizing-metro
const { getDefaultConfig } = require('expo/metro-config');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// Resolver configuration for web platformcd
config.resolver.resolveRequest = (context, moduleName, platform) => {
  // Exclude react-native-webrtc on web platform
  if (platform === 'web' && moduleName === 'react-native-webrtc') {
    return {
      type: 'empty',
    };
  }
  
  // Use default resolver for everything else
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
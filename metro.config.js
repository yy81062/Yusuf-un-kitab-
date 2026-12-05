const {getDefaultConfig, mergeConfig} = require('@react-native/metro-config');

/**
 * Metro Configuration
 * https://facebook.github.io/metro/docs/configuration
 */
const config = {
  resolver: {
    // Ensures 'buffer' npm package resolves correctly (used in TTSService)
    extraNodeModules: {
      buffer: require.resolve('buffer'),
    },
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);

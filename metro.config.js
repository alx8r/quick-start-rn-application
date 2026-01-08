const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('metro-config').MetroConfig}
 */
const defaultConfig = getDefaultConfig(__dirname);

const {
  resolver: { assetExts },
} = defaultConfig;

defaultConfig.transformer.babelTransformerPath = require.resolve('react-native-svg-transformer');
defaultConfig.transformer.getTransformOptions = async () => ({
  transform: {
    experimentalImportSupport: false,
    inlineRequires: false,
  },
});

defaultConfig.resolver.assetExts = assetExts.filter((ext) => ext !== 'svg');
defaultConfig.resolver.sourceExts.unshift('svg');

const config = {};

module.exports = mergeConfig(defaultConfig, config);

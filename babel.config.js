module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module:react-native-dotenv',
      {
        envName: 'APP_ENV',
        moduleName: '@env',
        path: '.env',
        blocklist: null,
        allowlist: null,
        safe: false,
        allowUndefined: true,
        verbose: false,
      },
    ],
    [
      'module-resolver',
      {
        root: ['.'],
        extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
        alias: {
          styles: './src/assets/styles/',
          media: './src/assets/media/',
          common: './src/common/',
          localization: './src/core/localization/',
          navigation: './src/core/navigation/',
          api: './src/core/api/',
          store: './src/core/store/',
          components: './src/ui/components/',
          composites: './src/ui/composites/',
          modules: './src/ui/modules/',
          screens: './src/screens/',
        },
      },
    ],
  ],
};

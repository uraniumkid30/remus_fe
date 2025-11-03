module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      // Keep the standard React Native preset
      ['module:@react-native/babel-preset', { jsxImportSource: 'nativewind' }],
    ],
    plugins: [
      // Module resolver for path aliases
      [
        'module-resolver',
        {
          root: ['./src'],
          extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
          alias: {
            '@components': './src/shared/components',
            '@features': './src/features',
            '@shared': './src/shared',
            '@images': './src/assets/images',
            '@assets': './src/assets',
            '@utils': './src/utils',
            '@styles': './src/styles',
            '@navigation': './src/navigation',
            '@state': './src/shared/state',
            '@constants': './src/shared/constants',
            '@services': './src/shared/services',
          },
        },
      ],
      // dotenv for environment variables
      [
        'module:react-native-dotenv',
        {
          envName: 'APP_ENV',
          moduleName: '@env',
          path: '.env',
        },
      ],
      // Nativewind (styling)
      'nativewind/babel',
      // Reanimated plugin (must be last)
      'react-native-reanimated/plugin',
    ],
  };
};

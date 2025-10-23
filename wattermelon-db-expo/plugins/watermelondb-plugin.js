const { withAppBuildGradle, withPodfile } = require('@expo/config-plugins');

const withWatermelonDB = (config) => {
  // Configure Android
  config = withAppBuildGradle(config, (config) => {
    if (!config.modResults.contents.includes('packagingOptions')) {
      config.modResults.contents = config.modResults.contents.replace(
        /android\s*{/,
        `android {
    packagingOptions {
        pickFirst 'lib/x86/libc++_shared.so'
        pickFirst 'lib/x86_64/libc++_shared.so'
        pickFirst 'lib/armeabi-v7a/libc++_shared.so'
        pickFirst 'lib/arm64-v8a/libc++_shared.so'
    }`
      );
    }
    return config;
  });

  // Configure iOS
  config = withPodfile(config, (config) => {
    const podfileContent = config.modResults.contents;

    if (!podfileContent.includes('simdjson')) {
      // Add WatermelonDB pod
      const watermelonPod = `
  # WatermelonDB dependency
  pod 'simdjson', path: '../node_modules/@nozbe/simdjson', modular_headers: true
`;

      config.modResults.contents = podfileContent.replace(
        /use_expo_modules!/,
        `use_expo_modules!${watermelonPod}`
      );
    }

    return config;
  });

  return config;
};

module.exports = withWatermelonDB;

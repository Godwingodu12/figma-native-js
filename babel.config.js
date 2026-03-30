module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ["babel-preset-expo", { jsxImportSource: "nativewind" }],
      "nativewind/babel",
    ],
    // 👇 The 'plugins' section must be SEPARATE from 'presets'
    plugins: [
      "react-native-reanimated/plugin",
    ],
  };
};
module.exports = {
  presets: [
    ['@babel/preset-env', { targets: { esmodules: false }, modules: 'commonjs' }],
    ['@babel/preset-react', { runtime: 'automatic' }],
    '@babel/preset-typescript',
  ],
};

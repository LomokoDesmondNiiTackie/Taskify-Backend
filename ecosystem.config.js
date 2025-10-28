module.exports = {
  apps: [
    {
      name: 'taskify',
      script: 'dist/server.js',
      watch: true,
      interpreter: 'node',
      env: {
        NODE_ENV: 'production',
        PORT: 3000
      }
    }
  ]
};

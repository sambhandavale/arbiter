module.exports = {
  async rewrites() {
    return [
      {
        source: '/adk-api/:path*',
        destination: 'http://localhost:8080/:path*',
      },
    ]
  },
}
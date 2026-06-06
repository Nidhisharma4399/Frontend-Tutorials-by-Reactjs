module.exports = ({ env }) => ({
  server: {
    request: {
      body: { sizeLimit: '100kb' }, // Optional: Also adjust body limit if needed
      headers: { maxSize: '16kb' }  // Increase header size limit
    }
  }
});
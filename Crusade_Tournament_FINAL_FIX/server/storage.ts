export const storagePut = async (key: string, data: Uint8Array, contentType: string) => {
  // Mock storage logic
  console.log(`[Storage] Uploaded ${key} (${contentType})`);
  return {
    url: `https://storage.example.com/${key}`,
    key,
  };
};

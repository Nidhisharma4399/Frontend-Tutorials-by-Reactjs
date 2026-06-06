export async function loadRemote(url) {
  try {
    const module = await import(/* @vite-ignore */ url);
    return module;
  } catch (err) {
    console.error("Failed to load remote:", url, err);
    return null;
  }
}

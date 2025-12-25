export function normalizeRouteName(name: string) {
  return name.replace(/\[(.+?)\]/g, ":$1");
}

export function cleanSlashes(path: string) {
  return path.replace(/\/+/g, "/");
}

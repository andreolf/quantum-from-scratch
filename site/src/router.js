export const router = {
  navigate(path) {
    location.hash = path;
  },
  
  getPath() {
    return location.hash.slice(1) || '/';
  }
};

import { createContext, useContext } from "react";

export const PhotoModalContext = createContext({
  openPhoto: () => {}
});

export function usePhotoLightbox() {
  return useContext(PhotoModalContext);
}

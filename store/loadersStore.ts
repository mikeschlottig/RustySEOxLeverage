/**
 * Zustand store of named loading flags (`links`, `seoLoader` at start), with show, hide and toggle.
 * Exports default `useLoaderStore`. Any name is accepted and added on first use. In memory only.
 */

import create from "zustand";

type LoaderState = {
  [key: string]: boolean;
};

interface LoaderStore {
  loaders: LoaderState;
  showLoader: (loaderName: string) => void;
  hideLoader: (loaderName: string) => void;
  toggleLoader: (loaderName: string) => void;
}

const useLoaderStore = create<LoaderStore>((set) => ({
  loaders: {
    links: false,
    seoLoader: false,
  }, // Initial state with no loaders

  showLoader: (loaderName: string) =>
    set((state) => ({
      loaders: { ...state.loaders, [loaderName]: true },
    })),

  hideLoader: (loaderName: string) =>
    set((state) => ({
      loaders: { ...state.loaders, [loaderName]: false },
    })),

  toggleLoader: (loaderName: string) =>
    set((state) => ({
      loaders: {
        ...state.loaders,
        [loaderName]: !state.loaders[loaderName],
      },
    })),
}));

export default useLoaderStore;

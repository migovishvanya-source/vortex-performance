import { createContext, useContext } from 'react';

export const SiteContext = createContext({
  navigate: () => {},
  openModal: () => {},
  openMenu: () => {},
});

export const useSite = () => useContext(SiteContext);

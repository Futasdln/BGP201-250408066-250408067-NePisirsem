import { createContext, ReactNode, useContext, useState } from 'react';
import { KOYU_RENKLER, RENKLER, TemaRenkleri } from '../constants/theme';

type ThemeContextDegeri = {
  koyuMod: boolean;
  renkler: TemaRenkleri;
  temayiDegistir: () => void;
};

const ThemeContext = createContext<ThemeContextDegeri | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [koyuMod, setKoyuMod] = useState(false);

  function temayiDegistir() {
    setKoyuMod((onceki) => !onceki);
  }

  const renkler = koyuMod ? KOYU_RENKLER : RENKLER;

  return (
    <ThemeContext.Provider value={{ koyuMod, renkler, temayiDegistir }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextDegeri {
  const baglam = useContext(ThemeContext);
  if (!baglam) {
    throw new Error('useTheme, ThemeProvider içinde kullanılmalıdır');
  }
  return baglam;
}

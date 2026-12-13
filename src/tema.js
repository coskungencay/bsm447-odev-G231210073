import { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Ek kural 7: karanlık / aydınlık tema. Seçim AsyncStorage'da bu anahtarla saklanır
const TEMA_ANAHTARI = 'tema';

export const paletler = {
  // Gündüz: açık zemin, gece mavisi vurgu
  aydinlik: {
    arkaPlan: '#F4F2EC',
    kart: '#FFFFFF',
    metin: '#1B1D2A',
    soluk: '#62677D',
    cizgi: '#E2DFD6',
    vurgu: '#3D3FB0',
    vurguMetin: '#FFFFFF',
    pc: '#2F6FDF',
    tarayici: '#178A5C',
    tehlike: '#C0392B',
  },
  // Gece: koyu lacivert zemin, dolunay sarısı vurgu
  karanlik: {
    arkaPlan: '#0E1022',
    kart: '#1A1D36',
    metin: '#ECEEFA',
    soluk: '#9EA3C4',
    cizgi: '#2A2E4F',
    vurgu: '#F2C14E',
    vurguMetin: '#1B1D2A',
    pc: '#3D6FD6',
    tarayici: '#1C8A60',
    tehlike: '#FF7A6E',
  },
};

const TemaBaglami = createContext(null);

export function TemaSaglayici({ children }) {
  const [karanlik, setKaranlik] = useState(false);
  const [yuklendi, setYuklendi] = useState(false);

  // Uygulama açılınca son seçilen temayı oku
  useEffect(() => {
    async function oku() {
      try {
        const kayitli = await AsyncStorage.getItem(TEMA_ANAHTARI);
        setKaranlik(kayitli === 'karanlik');
      } finally {
        setYuklendi(true);
      }
    }
    oku();
  }, []);

  // Anahtar değişince temayı uygula ve seçimi sakla
  function temayiDegistir(yeniDeger) {
    setKaranlik(yeniDeger);
    AsyncStorage.setItem(TEMA_ANAHTARI, yeniDeger ? 'karanlik' : 'aydinlik');
  }

  // Seçim okunmadan çizme: uygulama yanlış temayla bir an bile açılmasın
  if (!yuklendi) return null;

  const renkler = karanlik ? paletler.karanlik : paletler.aydinlik;

  return (
    <TemaBaglami.Provider value={{ karanlik, renkler, temayiDegistir }}>
      {children}
    </TemaBaglami.Provider>
  );
}

export function useTema() {
  return useContext(TemaBaglami);
}

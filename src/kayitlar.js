import { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Kaydedilen oyunlar telefonda AsyncStorage'da bu anahtarla, JSON metni olarak durur
const KAYIT_ANAHTARI = 'kaydedilen-oyunlar';

const KayitBaglami = createContext(null);

export function KayitSaglayici({ children }) {
  const [kayitlar, setKayitlar] = useState([]);
  const [yuklendi, setYuklendi] = useState(false);

  // Uygulama açılınca daha önce kaydedilenleri oku
  useEffect(() => {
    async function oku() {
      try {
        const metin = await AsyncStorage.getItem(KAYIT_ANAHTARI);
        if (metin) setKayitlar(JSON.parse(metin));
      } finally {
        setYuklendi(true);
      }
    }
    oku();
  }, []);

  // Listeyi hem ekrana hem telefona yaz
  function sakla(yeniListe) {
    setKayitlar(yeniListe);
    AsyncStorage.setItem(KAYIT_ANAHTARI, JSON.stringify(yeniListe));
  }

  function kaydet(oyun) {
    sakla([...kayitlar, oyun]);
  }

  function cikar(id) {
    sakla(kayitlar.filter((oyun) => oyun.id !== id));
  }

  function kayitliMi(id) {
    return kayitlar.some((oyun) => oyun.id === id);
  }

  // Kayıtlar okunmadan ekranları gösterme
  if (!yuklendi) return null;

  return (
    <KayitBaglami.Provider value={{ kayitlar, kaydet, cikar, kayitliMi }}>
      {children}
    </KayitBaglami.Provider>
  );
}

export function useKayitlar() {
  return useContext(KayitBaglami);
}

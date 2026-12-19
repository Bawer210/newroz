/**
 * Karakter oluşturma ve ad önerici için Kurmancî kadın ve erkek adları (#93).
 */

export type NameGender = 'kadin' | 'erkek';

export interface KurdName {
  name: string;
  gender: NameGender;
  meaning: string;
}

export const GENDER_LABELS: Record<NameGender, string> = {
  kadin: 'Kadın',
  erkek: 'Erkek',
};

export const KURDISH_NAMES: readonly KurdName[] = [
  // Kadın adları (37)
  { name: 'Rojîn', gender: 'kadin', meaning: 'Güneşli, güneş gibi aydınlık' },
  { name: 'Rojda', gender: 'kadin', meaning: 'Gün doğumu, şafak vakti' },
  { name: 'Rojbîn', gender: 'kadin', meaning: 'Güneşi gören, gün ışığı' },
  { name: 'Ronahî', gender: 'kadin', meaning: 'Aydınlık, ışık' },
  { name: 'Ronî', gender: 'kadin', meaning: 'Işık, nur' },
  { name: 'Stêrk', gender: 'kadin', meaning: 'Yıldız' },
  { name: 'Hêvî', gender: 'kadin', meaning: 'Umut' },
  { name: 'Berfîn', gender: 'kadin', meaning: 'Kardelen çiçeği' },
  { name: 'Nûjin', gender: 'kadin', meaning: 'Yeni yaşam' },
  { name: 'Jiyan', gender: 'kadin', meaning: 'Yaşam, hayat' },
  { name: 'Zîn', gender: 'kadin', meaning: 'Hayat dolu; Mem û Zîn destanının kadın kahramanı' },
  { name: 'Xecê', gender: 'kadin', meaning: 'Siyabend û Xecê destanının kadın kahramanı' },
  { name: 'Şîlan', gender: 'kadin', meaning: 'Yaban gülü, kuşburnu çiçeği' },
  { name: 'Gulê', gender: 'kadin', meaning: 'Gül' },
  { name: 'Gulîstan', gender: 'kadin', meaning: 'Gül bahçesi' },
  { name: 'Gulbahar', gender: 'kadin', meaning: 'Bahar gülü' },
  { name: 'Nêrgiz', gender: 'kadin', meaning: 'Nergis çiçeği' },
  { name: 'Bêrîvan', gender: 'kadin', meaning: 'Süt sağan, yaylacı kadın' },
  { name: 'Avşîn', gender: 'kadin', meaning: 'Mavi ve berrak su' },
  { name: 'Zelal', gender: 'kadin', meaning: 'Duru, berrak' },
  { name: 'Dîcle', gender: 'kadin', meaning: 'Mezopotamya’nın büyük nehri' },
  { name: 'Viyan', gender: 'kadin', meaning: 'Sevgi, istek, irade' },
  { name: 'Evîn', gender: 'kadin', meaning: 'Aşk, sevgi' },
  { name: 'Dilovan', gender: 'kadin', meaning: 'Merhametli, yüreği güzel' },
  { name: 'Narîn', gender: 'kadin', meaning: 'Zarif, ince' },
  { name: 'Zozan', gender: 'kadin', meaning: 'Yüksek yayla, serin dağ düzlüğü' },
  { name: 'Kejê', gender: 'kadin', meaning: 'Kumral, sarışın güzel' },
  { name: 'Sosin', gender: 'kadin', meaning: 'Zambak çiçeği' },
  { name: 'Hêlîn', gender: 'kadin', meaning: 'Kuş yuvası' },
  { name: 'Delal', gender: 'kadin', meaning: 'Değerli, sevgili, aziz' },
  { name: 'Havîn', gender: 'kadin', meaning: 'Yaz mevsimi' },
  { name: 'Çîçek', gender: 'kadin', meaning: 'Çiçek' },
  { name: 'Peyman', gender: 'kadin', meaning: 'Söz, ant, yemin' },
  { name: 'Mizgîn', gender: 'kadin', meaning: 'Müjde, iyi haber' },
  { name: 'Xezal', gender: 'kadin', meaning: 'Ceylan' },
  { name: 'Bihar', gender: 'kadin', meaning: 'İlkbahar' },
  { name: 'Arî', gender: 'kadin', meaning: 'ateşin koru ve külü' },

  // Erkek adları (36)
  { name: 'Kawa', gender: 'erkek', meaning: 'Demirci; zulme karşı Newroz ateşini yakan kahraman' },
  { name: 'Rostem', gender: 'erkek', meaning: 'Destansı yiğit, güçlü kahraman (Rostemê Zal)' },
  { name: 'Bawer', gender: 'erkek', meaning: 'İnanç, güven' },
  { name: 'Şêrko', gender: 'erkek', meaning: 'Dağ aslanı' },
  { name: 'Agir', gender: 'erkek', meaning: 'Ateş' },
  { name: 'Azad', gender: 'erkek', meaning: 'Özgür' },
  { name: 'Serhat', gender: 'erkek', meaning: 'Sınır boyu, serhat bölgesi' },
  { name: 'Botan', gender: 'erkek', meaning: 'Tarihi Cizre ve çevresi bölgesi' },
  { name: 'Sîpan', gender: 'erkek', meaning: 'Görkemli Süphan Dağı' },
  { name: 'Çiya', gender: 'erkek', meaning: 'Dağ' },
  { name: 'Baran', gender: 'erkek', meaning: 'Yağmur' },
  { name: 'Diyar', gender: 'erkek', meaning: 'Ülke, memleket; yüksek yer' },
  { name: 'Zana', gender: 'erkek', meaning: 'Bilge, âlim' },
  { name: 'Şiyar', gender: 'erkek', meaning: 'Uyanık, bilinçli' },
  { name: 'Hogir', gender: 'erkek', meaning: 'Dost, cana yakın yoldaş' },
  { name: 'Heval', gender: 'erkek', meaning: 'Arkadaş, yoldaş' },
  { name: 'Pêşeng', gender: 'erkek', meaning: 'Öncü, önder' },
  { name: 'Dildar', gender: 'erkek', meaning: 'Âşık, gönül veren' },
  { name: 'Dilşad', gender: 'erkek', meaning: 'Gönlü şen, mutlu' },
  { name: 'Ferhad', gender: 'erkek', meaning: 'Ferhad ile Şîrîn destanının dağı delen ustası' },
  { name: 'Mem', gender: 'erkek', meaning: 'Mem û Zîn destanının erkek kahramanı' },
  { name: 'Siyabend', gender: 'erkek', meaning: 'Siyabend û Xecê destanının kahramanı' },
  { name: 'Mîrza', gender: 'erkek', meaning: 'Soylu, beyzade; masal kahramanı' },
  { name: 'Mîran', gender: 'erkek', meaning: 'Beyler, önderler' },
  { name: 'Serdar', gender: 'erkek', meaning: 'Komutan, başbuğ' },
  { name: 'Şervan', gender: 'erkek', meaning: 'Savaşçı, yiğit' },
  { name: 'Ciwan', gender: 'erkek', meaning: 'Genç, delikanlı' },
  { name: 'Xebat', gender: 'erkek', meaning: 'Emek, çalışma, çaba' },
  { name: 'Hêmin', gender: 'erkek', meaning: 'Sakin, ağırbaşlı, huzurlu' },
  { name: 'Karwan', gender: 'erkek', meaning: 'Kervan' },
  { name: 'Zîrek', gender: 'erkek', meaning: 'Zeki, çalışkan, çevik' },
  { name: 'Rêber', gender: 'erkek', meaning: 'Rehber, yol gösteren' },
  { name: 'Rêzan', gender: 'erkek', meaning: 'Yol bilen, öncü' },
  { name: 'Aram', gender: 'erkek', meaning: 'Huzur, sükûnet' },
  { name: 'Welat', gender: 'erkek', meaning: 'Yurt, memleket' },
  { name: 'Birûsk', gender: 'erkek', meaning: 'Şimşek, yıldırım' },
];

/**
 * Verilen cinsiyet filtresine göre rastgele bir Kurmancî ad seçer.
 * Aynı adın üst üste gelmemesi için varsa `exclude` adı atlanır.
 */
export function randomName(gender?: NameGender, exclude?: string): KurdName {
  const pool = gender ? KURDISH_NAMES.filter((n) => n.gender === gender) : KURDISH_NAMES;
  const candidates = exclude && pool.length > 1 ? pool.filter((n) => n.name !== exclude) : pool;
  return candidates[Math.floor(Math.random() * candidates.length)];
}

/** Verilen ada göre listedeki kaydı bulur (büyük/küçük harf duyarsız). */
export function findName(value: string): KurdName | undefined {
  const q = value.trim().toLocaleLowerCase('tr');
  if (!q) return undefined;
  return KURDISH_NAMES.find((n) => n.name.toLocaleLowerCase('tr') === q);
}

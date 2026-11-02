import { createContext, useContext } from 'react';

/** arabLatin: Arap harfli asıl yazım önde, Latin okunuş altta küçük (varsayılan; Soranî resmi olarak
 *  Arap harfleriyle yazılır). both: Latin önde, Arap harfli altta. latin / arab: yalnız biri. */
export type CkbScript = 'arabLatin' | 'both' | 'latin' | 'arab';

/** Soranî metinlerin hangi yazıyla gösterileceği (ayarlardan; sağlayıcı yoksa Arap + Latin). */
export const CkbScriptContext = createContext<CkbScript>('arabLatin');

/** Soranî metin Latin harfle mi öne çıkıyor (soldan sağa yazılıyor)? */
export const ckbLatinPrimary = (s: CkbScript) => s === 'both' || s === 'latin';

export const useCkbScript = () => useContext(CkbScriptContext);

/** Latin harfe çevrilecek Soranî metin mi? Açıkça 'ckb-Arab' etiketli metin (alfabe harfleri) Arap harfli kalır. */
export const isCkb = (lang: string) => lang === 'ckb';

/** Hedef dili Soranî olan bir kursun içindeyiz: başka dildeki (Türkçe, İngilizce …) metinlerin
 *  içindeki Arap harfli parçalar Soranîdir ve Latin harfle de gösterilir. */
export const CkbEmbedContext = createContext(false);
export const useCkbEmbed = () => useContext(CkbEmbedContext);

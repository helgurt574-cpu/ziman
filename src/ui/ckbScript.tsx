import { createContext, useContext } from 'react';

export type CkbScript = 'both' | 'latin' | 'arab';

/** Soranî metinlerin hangi yazıyla gösterileceği (ayarlardan; sağlayıcı yoksa Latin + Arap). */
export const CkbScriptContext = createContext<CkbScript>('both');

export const useCkbScript = () => useContext(CkbScriptContext);

/** Latin harfe çevrilecek Soranî metin mi? Açıkça 'ckb-Arab' etiketli metin (alfabe harfleri) Arap harfli kalır. */
export const isCkb = (lang: string) => lang === 'ckb';

/** Hedef dili Soranî olan bir kursun içindeyiz: başka dildeki (Türkçe, İngilizce …) metinlerin
 *  içindeki Arap harfli parçalar Soranîdir ve Latin harfle de gösterilir. */
export const CkbEmbedContext = createContext(false);
export const useCkbEmbed = () => useContext(CkbEmbedContext);

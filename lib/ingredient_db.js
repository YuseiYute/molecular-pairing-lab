/**
 * ingredient_db.js
 * 食材データベース（75種）
 * 各食材の揮発性香気成分（VOC）リストを持つ。
 * Bernard Lahousse のフードペアリング理論に基づく成分選択。
 */

window.IngredientDB = {

  // ── 穀物・豆 ──
  "蕎麦":     { aroma: ["pyrazine","hexanal","benzaldehyde","linalool","geraniol","2-acetylpyrazine"] },
  "豆腐":     { aroma: ["hexanal","hexanol","acetaldehyde","pentanal","2-pentylfuran","nonanal"] },
  "納豆":     { aroma: ["pyrazine","ammonia","isovaleric acid","acetic acid","diacetyl","butyric acid"] },

  // ── 野菜 ──
  "セロリ":   { aroma: ["phthalide","limonene","pinene","myrcene","terpinene","selinene"] },
  "ズッキーニ":{ aroma: ["hexanal","nonanal","2-nonenal","benzaldehyde","trans-2-hexenal","1-octen-3-ol"] },
  "にんにく": { aroma: ["allicin","diallyl disulfide","diallyl trisulfide","methyl allyl disulfide","furfural"] },
  "玉ねぎ":   { aroma: ["propanethial S-oxide","diallyl disulfide","allicin","furfural","methional"] },
  "トマト":   { aroma: ["hexanal","trans-2-hexenal","6-methyl-5-hepten-2-one","geranial","1-penten-3-one","beta-ionone"] },
  "きゅうり": { aroma: ["trans-2-nonenal","trans-2,6-nonadienal","hexanal","nonanal","cucumber aldehyde"] },
  "ナス":     { aroma: ["hexanal","nonanal","2-nonenal","benzaldehyde","hexanol","1-octen-3-ol"] },
  "パプリカ": { aroma: ["2-isobutyl-3-methoxypyrazine","limonene","linalool","hexanal","2-methoxyphenol"] },
  "ピーマン": { aroma: ["2-isobutyl-3-methoxypyrazine","hexanal","trans-2-hexenal","6-methyl-5-hepten-2-one","1-penten-3-one"] },
  "ほうれん草":{ aroma: ["hexanal","1-octen-3-ol","2-pentylfuran","nonanal","trans-2-hexenal","beta-ionone"] },
  "アスパラ": { aroma: ["dimethyl sulfide","1-octen-3-ol","hexanal","2-acetyl-1-pyrroline","methional","nonanal"] },
  "ブロッコリー":{ aroma: ["dimethyl trisulfide","allyl isothiocyanate","hexanal","1-octen-3-ol","2-pentylfuran"] },
  "カリフラワー":{ aroma: ["dimethyl trisulfide","allyl isothiocyanate","methyl mercaptan","hexanal","phenethyl alcohol"] },
  "キャベツ": { aroma: ["allyl isothiocyanate","dimethyl sulfide","hexanal","methyl mercaptan","methional"] },
  "白菜":     { aroma: ["allyl isothiocyanate","dimethyl sulfide","hexanal","methional","benzaldehyde"] },
  "大根":     { aroma: ["allyl isothiocyanate","methyl mercaptan","dimethyl sulfide","4-methylthio-3-butenyl isothiocyanate"] },
  "人参":     { aroma: ["terpinolene","myrcene","beta-pinene","limonene","caryophyllene","sabinene"] },
  "ごぼう":   { aroma: ["hexanal","2-nonenal","nonanal","benzaldehyde","gamma-butyrolactone","geosmin"] },
  "れんこん": { aroma: ["hexanal","nonanal","2-nonenal","1-octen-3-ol","benzaldehyde","beta-ionone"] },
  "さつまいも":{ aroma: ["maltol","solanone","beta-ionone","linalool","trans-beta-damascenone","geraniol"] },
  "じゃがいも":{ aroma: ["methional","2-ethyl-3,6-dimethylpyrazine","hexanal","acetaldehyde","2-pentylfuran"] },
  "里芋":     { aroma: ["1-octen-3-ol","hexanal","nonanal","linalool","beta-pinene","methylbutyric acid"] },

  // ── キノコ・高級食材 ──
  "黒トリュフ":{ aroma: ["dimethyl sulfide","2,4-dithiapentane","methional","1-octen-3-ol","bis(methylthio)methane","anisole"] },
  "生ハム":   { aroma: ["hexanal","nonanal","diacetyl","ethyl acetate","acetic acid","2-methyl butanal","hexanoic acid"] },

  // ── 果物 ──
  "いちご":   { aroma: ["furaneol","linalool","methyl anthranilate","hexyl acetate","trans-2-hexenal","mesifurane"] },
  "りんご":   { aroma: ["2-methylbutyl acetate","hexyl acetate","butyl acetate","trans-2-hexenal","geraniol","linalool"] },
  "バナナ":   { aroma: ["isoamyl acetate","butyl acetate","2-pentanone","eugenol","linalool","trans-2-hexenal"] },
  "レモン":   { aroma: ["limonene","citral","gamma-terpinene","beta-pinene","geraniol","linalool","neral"] },
  "オレンジ": { aroma: ["limonene","decanal","linalool","myrcene","octanal","citral","alpha-pinene"] },
  "グレープフルーツ":{ aroma: ["nootkatone","limonene","caryophyllene","beta-pinene","myrcene","1-p-menthene-8-thiol"] },
  "ライム":   { aroma: ["limonene","beta-pinene","citral","linalool","gamma-terpinene","terpinen-4-ol"] },

  // ── 動物性タンパク ──
  "鶏肉":     { aroma: ["hexanal","nonanal","2,4-decadienal","2-undecenal","2-pentylfuran","methional"] },
  "豚肉":     { aroma: ["hexanal","nonanal","2,4-decadienal","2-pentylfuran","skatole","diacetyl"] },
  "牛肉":     { aroma: ["hexanal","nonanal","2,4-decadienal","methional","2-acetylpyrazine","2-pentylfuran"] },
  "鮭":       { aroma: ["1-octen-3-ol","hexanal","nonanal","2-nonenal","2,4-decadienal","trimethylamine"] },
  "マグロ":   { aroma: ["trimethylamine","dimethylamine","hexanal","nonanal","2,4-decadienal","1-octen-3-ol"] },
  "いか":     { aroma: ["trimethylamine","dimethylamine","hexanal","acetaldehyde","propanal","2-pentylfuran"] },
  "えび":     { aroma: ["pyrazine","2,6-dimethylpyrazine","pyrrole","trimethylamine","hexanal","nonanal"] },
  "帆立":     { aroma: ["dimethyl sulfide","1-octen-3-ol","hexanal","2-nonenal","trimethylamine","beta-ionone"] },

  // ── 発酵・乳製品 ──
  "チーズ":   { aroma: ["butyric acid","hexanoic acid","diacetyl","methyl ketones","lactic acid","acetic acid","isovaleric acid"] },
  "バター":   { aroma: ["diacetyl","butyric acid","hexanal","delta-octalactone","acetaldehyde","methyl ketones"] },
  "牛乳":     { aroma: ["hexanal","nonanal","diacetyl","2-heptanone","butyric acid","indole"] },
  "ヨーグルト":{ aroma: ["acetaldehyde","diacetyl","acetic acid","lactic acid","butyric acid","hexanal"] },
  "卵":       { aroma: ["hydrogen sulfide","dimethyl sulfide","methional","diacetyl","hexanal","nonanal"] },

  // ── 発酵調味料 ──
  "醤油":     { aroma: ["4-hydroxy-2(or5)-ethyl-5(or2)-methylfuranone","3-methyl butanal","2-phenylethanol","furfural","methylbutyric acid","phenylacetic acid"] },
  "味噌":     { aroma: ["diacetyl","butyric acid","furfural","4-ethylguaiacol","phenethyl alcohol","isovaleric acid"] },
  "かつお節": { aroma: ["dimethyl trisulfide","methional","pyrazine","2-furaldehyde","thiazole","hexanal"] },
  "昆布":     { aroma: ["dimethyl sulfide","hexanal","nonanal","2-nonenal","1-octen-3-ol","beta-ionone"] },

  // ── スパイス・ハーブ ──
  "生姜":     { aroma: ["zingiberene","bisabolene","ar-curcumene","camphene","linalool","geranial","6-gingerol"] },
  "唐辛子":   { aroma: ["capsaicin","2-methoxy-3-isobutylpyrazine","linalool","hexanal","2-pentylfuran","beta-pinene"] },
  "山椒":     { aroma: ["sanshool","limonene","beta-phellandrene","linalool","methyl cinnamate","geraniol"] },
  "わさび":   { aroma: ["allyl isothiocyanate","methyl isothiocyanate","phenethyl isothiocyanate","sec-butyl isothiocyanate"] },
  "ローズマリー":{ aroma: ["1,8-cineole","alpha-pinene","camphor","borneol","beta-myrcene","limonene"] },
  "タイム":   { aroma: ["thymol","carvacrol","linalool","para-cymene","1,8-cineole","gamma-terpinene"] },
  "バジル":   { aroma: ["linalool","eugenol","methyl chavicol","1,8-cineole","beta-ocimene","methyl eugenol"] },
  "ミント":   { aroma: ["menthol","menthone","1,8-cineole","limonene","beta-pinene","menthofuran"] },
  "パセリ":   { aroma: ["beta-phellandrene","myristicin","limonene","1-trimethoxy-2-(methoxymethyl)benzene","p-mentha-1,3,8-triene"] },
  "シナモン": { aroma: ["cinnamaldehyde","eugenol","linalool","beta-caryophyllene","methyl cinnamate","coumarin"] },
  "クローブ": { aroma: ["eugenol","eugenol acetate","beta-caryophyllene","alpha-humulene","methyl eugenol","isoeugenol"] },
  "ナツメグ": { aroma: ["sabinene","alpha-pinene","beta-pinene","myristicin","limonene","terpinen-4-ol","linalool"] },
  "カルダモン":{ aroma: ["1,8-cineole","alpha-terpinyl acetate","linalool","limonene","sabinene","beta-pinene"] },

  // ── 嗜好品・飲料 ──
  "コーヒー": { aroma: ["2-furfurylthiol","2-methylfuran-3-thiol","pyrazine","guaiacol","acetic acid","furfural","acetaldehyde"] },
  "紅茶":     { aroma: ["linalool","geraniol","benzaldehyde","phenethyl alcohol","beta-ionone","trans-2-hexenal","methyl salicylate"] },
  "緑茶":     { aroma: ["2-acetyl-1-pyrroline","linalool","phenethyl alcohol","hexanal","indole","methyl jasmonate"] },
  "バニラ":   { aroma: ["vanillin","p-hydroxybenzaldehyde","guaiacol","4-methylguaiacol","acetic acid","diacetyl"] },
  "チョコレート":{ aroma: ["2-phenylethanol","2-acetyl-1-pyrroline","pyrazine","linalool","vanillin","guaiacol","diacetyl"] },

  // ── 油脂・酒 ──
  "日本酒":   { aroma: ["isoamyl acetate","isoamyl alcohol","ethyl caproate","ethyl acetate","diacetyl","methyl salicylate"] },
  "ワイン":   { aroma: ["linalool","geraniol","nerol","ethyl acetate","beta-ionone","furaneol","eugenol"] },
  "ビール":   { aroma: ["isoamyl acetate","ethyl acetate","diacetyl","linalool","myrcene","geraniol"] },
  "オリーブオイル":{ aroma: ["hexanal","trans-2-hexenal","1-hexanol","E2-hexen-1-ol","nonanal","beta-pinene"] },
  "ごま油":   { aroma: ["pyrazine","2-furanmethanol","furfural","sesamol","sesaminol","guaiacol"] }
};

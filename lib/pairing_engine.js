/**
 * pairing_engine.js
 * MCS（Molecular Compatibility Score）算出エンジン
 *
 * アルゴリズム:
 *   Jaccard 係数 = |A ∩ B| / |A ∪ B|
 *   を 0〜100 に正規化して整数スコアとして返す。
 *   共通する VOC が多いほど高スコア。
 */

window.PairingEngine = (function () {

  /**
   * 2食材間の MCS を計算する。
   * @param {string} nameA - 食材A（IngredientDB のキー）
   * @param {string} nameB - 食材B（IngredientDB のキー）
   * @returns {{ score: number, shared: string[], totalA: number, totalB: number }}
   */
  function score(nameA, nameB) {
    const db = window.IngredientDB;
    if (!db[nameA] || !db[nameB]) {
      return { score: 0, shared: [], totalA: 0, totalB: 0 };
    }

    const setA = new Set(db[nameA].aroma);
    const setB = new Set(db[nameB].aroma);

    const shared = [...setA].filter(v => setB.has(v));
    const union   = new Set([...setA, ...setB]);

    const jaccard = union.size > 0 ? shared.length / union.size : 0;

    // Jaccard を 0-100 にスケールし、共通VOCがないとき最低1を加算しない
    const raw = Math.round(jaccard * 100);

    return {
      score:  raw,
      shared: shared,
      totalA: setA.size,
      totalB: setB.size,
    };
  }

  /**
   * ある食材に対して全食材のペアリングスコアを計算し、上位N件を返す。
   * @param {string} ingredient - 分析対象食材名
   * @param {number} [n=10]    - 返す件数
   * @returns {Array<{ name: string, score: number, shared: string[] }>}
   */
  function topPairings(ingredient, n = 10) {
    const db = window.IngredientDB;
    if (!db[ingredient]) return [];

    const results = [];

    for (const name of Object.keys(db)) {
      if (name === ingredient) continue;
      const result = score(ingredient, name);
      results.push({
        name:   name,
        score:  result.score,
        shared: result.shared,
      });
    }

    // スコア降順ソート。同スコアは名前順
    results.sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return a.name.localeCompare(b.name, 'ja');
    });

    return results.slice(0, n);
  }

  /**
   * MCS スコアに対応する評価ラベルを返す。
   * @param {number} score
   * @returns {string}
   */
  function grade(score) {
    if (score >= 40) return '驚異的';
    if (score >= 25) return '非常に高い';
    if (score >= 15) return '高い';
    if (score >= 8)  return '中程度';
    if (score >= 3)  return '低め';
    return 'ほぼなし';
  }

  return { score, topPairings, grade };

})();

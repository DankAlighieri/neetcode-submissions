class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        const word1: Map<string, number> = new Map();
        const word2: Map<string, number> = new Map();

        if (s.length !== t.length) return false;

        for (const c of s) {
            if(word1.get(c) !== undefined) {
                word1.set(c, word1.get(c) + 1);
            } else {
                word1.set(c, 1);
            }
        }
        for (const c of t) {
            if(word2.get(c) !== undefined) {
                word2.set(c, word2.get(c) + 1);
            } else {
                word2.set(c, 1);
            }
        }

        for( const [k, v] of word1) {
            if(!word2.has(k) || word2.get(k) !== v) return false;
        }

        return true;
    }
}

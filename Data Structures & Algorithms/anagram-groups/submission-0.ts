class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        let strHash: Map<string, string[]> = new Map();

        const ordenadas = strs.map((s) => [...s].sort().join(""));
        let index = 0;
        for (let str of strs) {
            let key = [...str].sort().join("");
            let quant = strHash.get(key);

            if (quant !== undefined) {
                quant.push(str);
            } else {
                strHash.set(key, [str]);
            }
        }

        return [...strHash.values()];
    }
}

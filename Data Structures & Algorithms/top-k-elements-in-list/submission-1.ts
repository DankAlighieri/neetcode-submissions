class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const freqMap: Map<number, number> = new Map(); // freqMap<num, freq>

        for (let n of nums) {
            let quant = freqMap.get(n);
            freqMap.set(n, (freqMap.get(n) ?? 0) + 1);
        }

        const arr = [...freqMap].sort((a,b) => b[1] - a[1]);
        return arr.slice(0,k).map(([n]) => n);
    }
}

class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        let c, i = 0;
        let cHash: Map<number, number> = new Map();

        for (let n of nums) {
            c = cHash.get(n);
            if ( c !== undefined) {
                return [c,i]
            }
            cHash.set(target - n, i++);
        }
    }
}

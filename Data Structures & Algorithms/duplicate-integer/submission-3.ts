class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        const counts: Map<number, number> = new Map();

        if(nums.length === 0) return false;
        for (const n of nums) {
            if (counts.get(n) !== undefined) return true;
            counts.set(n, 1);
        }

        return false;
    }
}

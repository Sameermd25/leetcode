/**
 * @param {number[]} nums
 * @return {number}
 */
var majorityElement = function (nums) {
    nums.sort((a, b) => a - b);
    console.log(nums)
    let l = 0;
    let count = 0;
    let maxCount = 0;
    let maxValue = -1;
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] == nums[l]) {
            count++;
        } else {

            if (count > maxCount) {
                maxCount = count;
                maxValue=nums[l]
            }
            //maxCount=Math.max(maxCount,i-l)
            l=i;
            count=1;
        }
    }

    if (count > maxCount) {
        maxValue = nums[l];
    }
    return maxValue;
};
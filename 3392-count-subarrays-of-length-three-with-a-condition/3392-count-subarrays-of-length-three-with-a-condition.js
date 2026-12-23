/**
 * @param {number[]} nums
 * @return {number}
 */
var countSubarrays = function(nums) {
    let res=0;
    for(let i=0;i<nums.length;i++){
        let sum=nums[i]+nums[i+2];
        let mid=nums[i+1];
        if(sum==mid/2){
            res++;
        }
    }
    return res
};
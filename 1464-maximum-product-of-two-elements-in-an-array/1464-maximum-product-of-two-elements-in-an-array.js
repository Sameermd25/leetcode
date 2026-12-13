/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function(nums) {
    let max=-Infinity;
    let secMax=-Infinity
    for(let i=0;i<nums.length;i++){
        if(nums[i]>max){
            secMax=max;
            max=nums[i]
        }else if(nums[i]>secMax){
            secMax=nums[i]
        }
    }
    return (max-1)*(secMax-1)
};
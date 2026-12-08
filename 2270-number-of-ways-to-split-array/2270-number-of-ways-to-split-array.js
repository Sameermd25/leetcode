/**
 * @param {number[]} nums
 * @return {number}
 */
var waysToSplitArray = function(nums) {
    let res=0;
    let lSum=0;
    let rSum=nums.reduce((a,b)=>a+b,0);
    for(let i=0;i<nums.length-1;i++){
        lSum+=nums[i];
        rSum-=nums[i];
        //console.log(lSum,rSum)
        if(lSum>=rSum){
            res++
        }
    }
    return res
};
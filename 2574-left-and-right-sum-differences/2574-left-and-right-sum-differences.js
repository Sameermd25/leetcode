/**
 * @param {number[]} nums
 * @return {number[]}
 */
var leftRightDifference = function(nums) {
    let l=0;
    let r=nums.slice(1).reduce((a,b)=>a+b,0);
    let res=[]
    for(let i=0;i<nums.length;i++){
        res.push(Math.abs(r-l));
        l+=nums[i];
        r-=nums[i+1]
    }
    console.log(res)
    return res
};
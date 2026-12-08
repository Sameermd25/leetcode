/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumAverageDifference = function(nums) {
    let lSum=0;
    let rSum=nums.reduce((a,b)=>a+b,0);

    let minAvg=Infinity
    let res=0;
    for(let i=0;i<nums.length;i++){
        lSum+=nums[i];
        rSum-=nums[i];
        let x=i+1;
        let y=nums.length-i-1;
        let avg=average(lSum,rSum,x,y)
        if(avg<minAvg){
            minAvg=avg;
            res=i
        }
        //minAvg=Math.min(avg,minAvg)
    }

    return res

    function average(lSum,rSum,x,y){
       return Math.abs(Math.floor(lSum/x)-(y==0?0:Math.floor(rSum/y)))
    }
};
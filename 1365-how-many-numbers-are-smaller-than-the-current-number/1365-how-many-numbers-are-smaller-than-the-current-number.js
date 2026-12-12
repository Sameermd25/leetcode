/**
 * @param {number[]} nums
 * @return {number[]}
 */
var smallerNumbersThanCurrent = function(nums) {
    let newArr=[...nums];
    newArr.sort((a,b)=>a-b);
    let map=new Map();
    for(let i=0;i<newArr.length;i++){
        if (!map.has(newArr[i])) {
            map.set(newArr[i], i);
        }
    }
    return nums.map(num => map.get(num));
};
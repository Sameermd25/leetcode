/**
 * @param {number[]} gain
 * @return {number}
 */
var largestAltitude = function(gain) {
   let curr=0;
   let max=0;
   for(let g of gain){
        curr+=g;
        max=Math.max(max,curr)
   } 
   return max
};
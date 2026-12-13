/**
 * @param {number[]} arr
 * @return {number}
 */
var sumOddLengthSubarrays = function(arr) {
    let res=0;
    for(let i=0;i<arr.length;i++){
        for(let j=i;j<arr.length;j+=2){
            res+=sum(i,j)
        }
    }

    return res

    function sum(x,y){
        let sum=0;
        for(let i=x;i<=y;i++){
            sum+=arr[i]
        }
        return sum;
    }
};
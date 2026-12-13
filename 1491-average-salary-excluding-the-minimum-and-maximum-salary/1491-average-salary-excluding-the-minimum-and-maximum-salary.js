/**
 * @param {number[]} salary
 * @return {number}
 */
var average = function(salary) {
    let max=Math.max(...salary)
    let min=Math.min(...salary)
    let sum=salary.reduce((a,b)=>{
        if(!(b==max || b==min)){
            return a+b
        }else{
            return a
        }
    },0)
    return sum/(salary.length-2)
};
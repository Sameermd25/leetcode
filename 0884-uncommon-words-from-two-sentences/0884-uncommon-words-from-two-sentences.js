/**
 * @param {string} s1
 * @param {string} s2
 * @return {string[]}
 */
var uncommonFromSentences = function(s1, s2) {
    let a1=s1.split(" ");
    let a2=s2.split(" ");

    let map=new Map();
    for(let item of a1){
        map.set(item,(map.get(item)||0)+1)
    }
    for(let item of a2){
        map.set(item,(map.get(item)||0)+1)
    } 
    let res=[];
    for(let [key,value] of map){
        if(value==1){
            res.push(key)
        }
    }
    //console.log(map)
    return res
};
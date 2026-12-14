/**
 * @param {string} word1
 * @param {string} word2
 * @return {string}
 */
var mergeAlternately = function(word1, word2) {
    let res="";
    let x=0;
    for(let i=0;i<Math.min(word1.length,word2.length);i++){
        res+=word1[i];
        res+=word2[i];
        x++;
    }

    return res+word1.slice(x)+word2.slice(x);
};
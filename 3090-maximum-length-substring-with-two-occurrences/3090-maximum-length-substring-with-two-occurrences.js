/**
 * @param {string} s
 * @return {number}
 */
var maximumLengthSubstring = function (s) {
    let l = 0;
    let map = new Map();
    let max = 0;
    for (let i = 0; i < s.length; i++) {
        map.set(s[i], (map.get(s[i]) || 0) + 1);
        while (map.get(s[i]) > 2) {
            map.set(s[l], map.get(s[l]) - 1);
            l++;
        }

        max = Math.max(max, i - l + 1);
    }
    console.log(map)
    return max;
};
/**
 * @param {number} celsius
 * @return {number[]}
 */
var convertTemperature = function(celsius) {
    let k=celsius+273.15
    let f=celsius*1.8 +32.00
    return [k,f]
};
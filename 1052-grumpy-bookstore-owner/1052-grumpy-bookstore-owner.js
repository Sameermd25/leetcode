/**
 * @param {number[]} customers
 * @param {number[]} grumpy
 * @param {number} minutes
 * @return {number}
 */
var maxSatisfied = function(customers, grumpy, minutes) {
    let satisfied = 0;
    let extra = 0;
    let maxExtra = 0;

    // Step 1: Count customers who are already satisfied
    for (let i = 0; i < customers.length; i++) {
        if (grumpy[i] === 0) {
            satisfied += customers[i];
        }
    }

    // Step 2: Calculate extra satisfied customers in first window
    for (let i = 0; i < minutes; i++) {
        if (grumpy[i] === 1) {
            extra += customers[i];
        }
    }
    

    maxExtra = extra;

    // Step 3: Slide the window
    for (let i = minutes; i < customers.length; i++) {

        // Add the new customer count entering the window
        if (grumpy[i] === 1) {
            extra += customers[i];
        }

        // Remove the customer count leaving the window
        if (grumpy[i - minutes] === 1) {
            extra -= customers[i - minutes];
        }

        maxExtra = Math.max(maxExtra, extra);
    }

    // Step 4: Return total satisfied customers
    return satisfied + maxExtra;
};

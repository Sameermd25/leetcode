
var slowestKey = function(releaseTimes, keysPressed) {
    let maxA = "";
    let max = 0;
    let prev = 0;

    for (let i = 0; i < releaseTimes.length; i++) {
        let x = releaseTimes[i] - prev;

        if (x > max) {
            max = x;
            maxA = keysPressed[i];
        }
        else if (x === max) {
            if (keysPressed[i] > maxA) {
                maxA = keysPressed[i];
            }
        }

        prev = releaseTimes[i];
    }

    return maxA;
};

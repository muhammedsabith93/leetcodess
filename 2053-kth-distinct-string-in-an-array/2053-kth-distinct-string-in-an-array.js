/**
 * @param {string[]} arr
 * @param {number} k
 * @return {string}
 */

var kthDistinct = function(arr, k) {

    for (let i = 0; i < arr.length; i++) {

        if (arr.indexOf(arr[i]) === arr.lastIndexOf(arr[i])) {

            k--;

            if (k === 0) {
                return arr[i];
            }
        }
    }

    return "";
};

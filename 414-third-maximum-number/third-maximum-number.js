/**
 * @param {number[]} nums
 * @return {number}
 */
var thirdMax = function(nums) {
    let first =null;
    let second =null;
    let third =null;

    for(const n of nums){
        if (n===first || n===second|| n===third){
            continue;
        }
        if(first==null || n>first){
            third=second;
            second=first;
            first=n;
        }
        else if (second ===null || n>second){
            third= second;
            second=n;
        }
        else if (third===null || n>third){
            third=n;

        }
    }
    return third!=null? third:first;
};
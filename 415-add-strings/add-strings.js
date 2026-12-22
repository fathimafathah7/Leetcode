/**
 * @param {string} num1
 * @param {string} num2
 * @return {string}
 */
var addStrings = function(num1, num2) {
    let result=""
let carry=0;
let i=num1.length-1;
let j=num2.length-1;
while(i>=0 || j>=0 || carry>0){
        const digit1= i>=0? num1.charCodeAt(i) - 48 : 0;
        const digit2=j>=0 ? num2.charCodeAt(j) - 48 : 0;

                let sum = digit1 + digit2 + carry;
                 let digit = sum % 10;
        carry = Math.floor(sum / 10);

        result = digit + result;

        i--;
        j--;
}
return result;
};
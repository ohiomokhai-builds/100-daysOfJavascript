
const prompt = require('prompt-sync')();

let number = Number(prompt("Enter any Digits: "));
let sum = 0;
let newSum = 0;

sumDigits = (number) => {

    while (isNaN(number)) {
    
        let response = "Invalid Input!! Please Try!!";
        console.log(response);
        number = Number(prompt("Enter any Digits: "));
    }

    if (number > 0) {
    
        while (number > 0 ) {

		    let quotient = Math.floor(number / 10);
		    let reminder = number % 10;

		    number = quotient;
		    sum = sum + reminder;

	    }
	    
	    while (sum > 0) {

	    
	        let quotient = Math.floor(sum / 10);
		    let reminder = sum % 10;
		    sum = quotient;
		    newSum = newSum + reminder; 
	    }
	    
	    if (newSum > 9) {
	        newSum -= 9;
	    }
	    
	return newSum;
	    
    } else if (number < 0) {
    
    let negativeConvert = number * -1;
    
        while (negativeConvert > 0) {

		    let quotient = Math.floor(negativeConvert / 10);
		    let reminder = negativeConvert % 10;

		    negativeConvert = quotient;
		    sum = sum + (reminder * -1);

	    }

	    let sumConvert = sum * -1;
	    while (sumConvert > 0) {
	    
	        let quotient = Math.floor(sumConvert / 10);
		    let reminder = sumConvert % 10;
		    sumConvert = quotient
		    newSum = newSum + reminder * -1; 
	    }
	    
	    if (newSum < -9) {
	        newSum += 9;
	    }
	    
    return newSum;

    }   
    
}

console.log(sumDigits(number));



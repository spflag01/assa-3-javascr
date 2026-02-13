/*first problem*/

function newPrice(currentPrice,discount){
      if (typeof currentPrice !== "number" || typeof discount !== "number"
      ) {
    return "Invalid";
  }
  if (discount <= 0 || discount > 100) {
    return "Invalid";
  }

    const discountprice=(currentPrice*discount)/100;
    const Price=currentPrice-discountprice;
    return Price.toFixed(3);

}

/*2nd problem*/

function validOtp(otp){
   if(typeof otp!="string"){
    return "invalid";
    

   }
    if (otp[0] === "p" && otp[1] === "h") 
    {
        if(otp.length==8){
            return true;
        }
        else{
            return false;

        }
    }
    else{
        return false;
    }

   
}

/*3rd problem*/

function calculateScore(marks) {
    if (!marks || typeof marks !== "object") {
        return "invalid input";
    }

    const total = (marks.right || 0) + (marks.wrong || 0) + (marks.skip || 0);

    if (total !== 100) {
        return "invalid";
    }

    const result = (marks.right * 1) - (marks.wrong * 0.25) + (marks.skip * 0);
    return result;
}

/*4th problem*/


function gonoVote(array) {
    if (!Array.isArray(array)) {
        return "invalid";
    }

    let sumofha = 0;
    let sumofno = 0;

    for (const i of array) {
        if (i === 'ha') {
            sumofha++;
        } else {
            sumofno++;
        }
    }

    if (sumofha > sumofno) {
        return "true";
    } 
    else if (sumofha < sumofno) {
        return "false";
    } 
    else {
        return "equal";
    }
}

/*5th problem*/

function analyzeText(str) {
    if ( typeof str !== "string") {
        return "invalid";
    }

    const arr = str.trim().split(" ");
    let maxLength = 0;
    let longestWord = "";

    for (let word of arr) {
        if (word.length > maxLength) {
            maxLength = word.length;
            longestWord = word;
        }
    }


    let token = 0;
    for (let ch of str) {
        if (/[a-zA-Z]/.test(ch)) {
            token++;
        }
    }

    return {
        longestWord: longestWord,
        token: token
    };
}




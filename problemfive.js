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



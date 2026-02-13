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



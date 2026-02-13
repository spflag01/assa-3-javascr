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
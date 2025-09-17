for(let i = 1; i < 101; i++) {
    let stringa = "";

    if (i % 3 == 0) {
        stringa += "Fizz";
    }
    if (i % 5 == 0) {
        stringa += "Buzz";
    }
    if (stringa) {
        console.log(stringa);
    } else {
        console.log(i)
    }
}










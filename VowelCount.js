let str ="Hello World"
let vowelCount = 0; // reset count
for (let i = 0; i < str.length; i++) {
    let char = str.charAt(i).toLowerCase();
    switch (char) {
        case 'a':
        case 'e':
        case 'i':
        case 'o':
        case 'u':
            console.log(char);
            vowelCount++;
            break;
    }


}


console.log("Total number of vowels (using switch): " + vowelCount);
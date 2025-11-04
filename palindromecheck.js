let str = "madam";
str = str.trim();


//write a logic to check if the given string is palindrome or not
let reverseStr = "";
for (let i = str.length - 1; i >= 0; i--) {
    reverseStr += str[i];
}
if (str === reverseStr) {
    console.log(str + " is a palindrome");
} else {
    console.log(str + " is not a palindrome");
}

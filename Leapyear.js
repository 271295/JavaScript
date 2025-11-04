let year = 2024;
export function isLeapYear(year) {
    if (year % 4 === 0) {
        return "Leap Year";
    } else {
        return "Not a Leap Year";
    }
}
let isLeap = isLeapYear(year);
console.log(year + " is a leap year? " + isLeap);

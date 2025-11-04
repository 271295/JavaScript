let age = 25+2;
//using switch case determine if a person is eligible to vote or not


switch (true) {
    case (age === 18):
        console.log("Just eligible to vote");
        break;
    case (age > 18):
        console.log("Already Eligible to vote");
        break;
    case (age < 18 && age > 0):
        console.log("Not eligible to vote");
        break;
    default:
        console.log("Invalid age");
        break;
}



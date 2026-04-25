/* Task 1: Compile Participant Details with Shorthand Property Names */
// TODO: Construct an object named `participant` with properties for `name`, `age`, and `studyField`. Utilize shorthand property names to simplify your code.
let name;
let age;
let studyField;
const participant = {
    name,
    age,
    studyField,

}

/* Task 2: Implement a Shorthand Function for Participant Info */
// TODO: Copy the `participant` object by adding a shorthand method named `displayInfo` that prints the participant's details using `this` and a template string.
const participantCopy = {
    ...participant,
    displayInfo() {
    console.log(`${this.name} is ${this.age}, working in ${studyField}.`)
    }
}

/* Task 3: Implement a Same Shorthand Arrow Function for Participant Info */
// TODO: Echo the above task with an arrow function. Observe the behavior of `this` and explain your findings.
const participantCopy2 = {
    ...participant,
    displayInfo: () => {
        console.log (`${this.name} is ${this.age}, working in ${studyField}.`);
    }
}

/*
 * Observations:
 * as name, age, and studyField are undefined, the result is the same as before in task 2. This changes however, once you start defining these variables. They will show in the first copy, but will return as undefined in the second copy featuring an arrow function to create this method. This is due to 'this' pointing to a window object, and these properties will return undefined because they arent actually in there.
 */

/* Task 4: Using Computed Property Names */
// TODO: Implement a function named `updateParticipantInfo` that takes a property name and value as arguments alongside an object and returns a new object with that property dynamically set.

function updateParticipantInfo(obj,a,b) { 
    //object is passed along with two other parameters that will act as the object's new propety and values in that order (set dynamically).
    obj[a] = b;
    return obj;
}

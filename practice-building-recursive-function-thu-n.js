function reverseString(string) {
    if (string.length === 1) {
        return string;
    }
    return string[string.length - 1] + reverseString(string.slice(0, -1));
}

console.log(reverseString("Recursion"));
console.log(reverseString("is"));
console.log(reverseString("a"));
console.log(reverseString("tricky"));
console.log(reverseString("topic"));
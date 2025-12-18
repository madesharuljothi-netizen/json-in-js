

var student= {
    name: "Madesh",
    grade: 7
}

console.log(typeof(student))


let json_data = JSON.stringify(student)

console.log(typeof(json_data))

let my_computer = JSON.parse(json_data)
console.log(typeof(my_computer))


async function multiply(a, b) {
    return a * b
}

async function display() {
    let result = await multiply(5, 20); // wait for multiply( to finish)
    console.log(result);
}
display(); // output

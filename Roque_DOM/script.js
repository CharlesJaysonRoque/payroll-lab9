const title = document.getElementById('title');
const nameInput = document.getElementById('nameInput')
const ageInput = document.getElementById('ageInput')
const emailInput = document.getElementById('emailInput')
const output = document.getElementById('inner-output')

const description = document.querySelector('.description');
const button = document.querySelector('#btnclick');

button.addEventListener('click', () => {
    let name = nameInput.value;
    let age = ageInput.value;
    let email = emailInput.value;

    output.innerHTML = `<h2>Button clicked!</h2>`

    if(age == 18){
        output.innerHTML += `<p>Welcome ${name}, you are now an adult! loose equality</p>`
    }
    else {
        output.innerHTML += `<p>Hello ${name}, you are ${age} years old</p>`
    }

    if(age === 18){
        output.innerHTML += `<p>Welcome ${name}, you are now an adult! strict equality</p>`
    }
    else {
        output.innerHTML += `<p>Hello ${name}, you are ${age} years old</p>`
    }

    if(name !== "" && age !== "" && email !== "") {
        output.innerHTML += `<p>Hi ${name}, i am ${age} years old and my email is ${email}.</p>`
    }
    else {
        output.innerHTML += `<p>Please fill up in all fields</p>`
    }

});







const form = document.querySelector("#form")

const nameInput = document.querySelector("#name")
const emailInput = document.querySelector("#email")
const phoneInput = document.querySelector("#phone")
const passwordInput = document.querySelector("#password")

const strengthText = document.querySelector("#strength")

const toggle = document.querySelector("#toggle")

let submissions = JSON.parse(localStorage.getItem("submissions")) || []


// name validation
nameInput.addEventListener("input", () => {
if(nameInput.value.length < 3){
document.querySelector("#nameError").innerText = "Name too short"
}else{
document.querySelector("#nameError").innerText = ""
}
})


// email validation
emailInput.addEventListener("input", () => {
if(!emailInput.value.includes("@")){
document.querySelector("#emailError").innerText = "Invalid email"
}else{
document.querySelector("#emailError").innerText = ""
}
})


// phone validation
phoneInput.addEventListener("input", () => {
if(phoneInput.value.length != 10){
document.querySelector("#phoneError").innerText = "Phone must be 10 digits"
}else{
document.querySelector("#phoneError").innerText = ""
}
})


// password strength
passwordInput.addEventListener("input", () => {

let val = passwordInput.value

if(val.length < 6){
strengthText.innerText = "Weak"
strengthText.style.color = "red"
}
else if(val.length < 10){
strengthText.innerText = "Medium"
strengthText.style.color = "orange"
}
else{
strengthText.innerText = "Strong"
strengthText.style.color = "green"
}

})


// show hide password
toggle.addEventListener("click", () => {

if(passwordInput.type === "password"){
passwordInput.type = "text"
toggle.innerText = "Hide"
}else{
passwordInput.type = "password"
toggle.innerText = "Show"
}

})


// form submit
form.addEventListener("submit", (e) => {

e.preventDefault()

const data = {
name: nameInput.value,
email: emailInput.value,
phone: phoneInput.value
}

submissions.push(data)

localStorage.setItem("submissions", JSON.stringify(submissions))

alert("Form submitted!")

form.reset()

})
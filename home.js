var firstName = document.getElementById("inputName");
var email = document.getElementById("mail");
var password = document.getElementById("password");
var date = document.getElementById("date");
var select = document.getElementById("select");

var db = "signUp";
var dataBase = $BSD.db.open("signUp");

function formShow(){
    dataBase.set(firstName.value, email.value, password.value, date.value, select.value);

    firstName.value = "";
    email.value = "";
    password.value = "";
    date.value = "";
    select.value = "";
}
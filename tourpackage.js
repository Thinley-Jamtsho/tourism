
var firstName = document.getElementById("inputName");
var mail = document.getElementById("mail");
var date = document.getElementById("date");
var tour = document.getElementById("select");

var db = "Booking_list";
var dataBase = $BSD.db.open("Booking_list");

function booking(){

    alert("Your Booking has been successful");
  dataBase.set(firstName.value, mail.value, date.value, tour.value);

  

  // firstName.value = "";
  // mail.value = "";
  // date.value = "";
  // tour.value = "";


    }
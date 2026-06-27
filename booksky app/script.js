//select popup overlay , box, button

var popupoverlay = document.querySelector(".popup-overlay");
var popupbox = document.querySelector(".popup-box");
var addpopupbutton = document.getElementById("add-popup-button");

addpopupbutton.addEventListener("click", function () {
  popupoverlay.style.display = "block";
  popupbox.style.display = "block";
});

//select cancel button

var cancelpopup = document.getElementById("cancel-popup");
cancelpopup.addEventListener("click", function (event) {
  event.preventDefault();
  popupoverlay.style.display = "none";
  popupbox.style.display = "none";
});

//select book container,add book button,book-title-input,book-author-input,book-description-input

var container = document.querySelector(".container");
var addbook = document.getElementById("add-book");
var booktitleinput = document.getElementById("book-title-input");
var bookauthorinput = document.getElementById("book-author-input");
var bookdescriptioninput = document.getElementById("book-description-input");

// add button
addbook.addEventListener("click", function (event) {
  event.preventDefault();

  popupoverlay.style.display = "none";
  popupbox.style.display = "none";

  var div = document.createElement("div");
  div.setAttribute("class", "book-container");

  div.innerHTML = `
        <h2>${booktitleinput.value}</h2>
        <h5>${bookauthorinput.value}</h5>
        <p>${bookdescriptioninput.value}</p>
        <button onclick="deletebook(event)">Delete</button>
    `;
  container.append(div);
});

function deletebook(event) {
  event.target.parentElement.remove();
}

//search page

function searchpage() {
  window.location.href = "https://www.readanybook.com/";
}

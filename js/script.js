let btn = document.querySelector(".btn");
let second = document.querySelector(".second");
let correct = document.getElementById("btn2");
let wrong = document.getElementById("btn");
let non = document.getElementById("btn3");
let first = document.querySelector(".first");
let scor = document.getElementById("scor");
let back = document.getElementById("back");
let continu = document.getElementById("continu");
let third = document.querySelector(".third");
let btn21 = document.getElementById("btn21");
let btn19 = document.getElementById("btn19");
let btn10 = document.getElementById("btn10"); 
let backs = document.getElementById("backs");
let four = document.querySelector(".question");
let btn211 = document.getElementById("btn21");
let btn191 = document.getElementById("btn19");
let btn101 = document.getElementById("btn10"); 
let backs1 = document.getElementById("backs1");


btn101.addEventListener("click", function() {
    if (scor.textContent == "score: 0") {
    scor.innerHTML = "Score: -1";
  } else if (scor.textContent == "Score: 1") {
    scor.innerHTML = "Score: 0";
  }   else if (scor.textContent == "Score: 2") {
    scor.innerHTML = "Score: 1";
  } else if (scor.textContent == "Score: -1") {
    scor.innerHTML = "Score: -2";
  } else if (scor.textContent == "Score: -2") {
    scor.innerHTML = "Score: -3";
  } else if (scor.textContent == "Score: -3") {
    scor.innerHTML = "Score: -4";
  } else if (scor.textContent == "Score: -4") {
    scor.innerHTML = "Score: -5";
  } else if (scor.textContent == "Score: -5") {
    scor.innerHTML = "Score: -6";
  } else if (scor.textContent == "Score: -6") {
    scor.innerHTML = "Score: -7";
  } else if (scor.textContent == "Score: -7") {
    scor.innerHTML = "Score: -8";
  } else if (scor.textContent == "Score: -8") {
    scor.innerHTML = "Score: -9";
  } else if (scor.textContent == "Score: -9") {
    scor.innerHTML = "Score: -10";
  } else if (scor.textContent == "Score: -10") {
    scor.innerHTML = "Score: -11";
  } else if (scor.textContent == "Score: -11") {
    scor.innerHTML = "Score: -12";
  } else if (scor.textContent == "Score: 4") {
    scor.innerHTML = "Score: 3";
  } else if (scor.textContent == "Score: 5") {
    scor.innerHTML = "Score: 4";
  } else if (scor.textContent == "Score: 6") {
    scor.innerHTML = "Score: 5";
  } else if (scor.textContent == "Score: 7") {
    scor.innerHTML = "Score: 6";
  } else if (scor.textContent == "Score: 8") {
    scor.innerHTML = "Score: 7";
  } else if (scor.textContent == "Score: 9") {
    scor.innerHTML = "Score: 8";
  } else if (scor.textContent == "Score: 10") {
    scor.innerHTML = "Score: 9";
  }

})


btn191.addEventListener("click", function() {
  if (scor.textContent == "score: 0") {
    scor.innerHTML = "Score: 1";
  } else if (scor.textContent == "Score: 1") {
    scor.innerHTML = "Score: 2";
  }   else if (scor.textContent == "Score: 2") {
    scor.innerHTML = "Score: 3";
  } else if (scor.textContent == "Score: -1") {
    scor.innerHTML = "Score: 0";
  } else if (scor.textContent == "Score: -2") {
    scor.innerHTML = "Score: -1";
  } else if (scor.textContent == "Score: -3") {
    scor.innerHTML = "Score: -2";
  } else if (scor.textContent == "Score: -4") {
    scor.innerHTML = "Score: -3";
  } else if (scor.textContent == "Score: -5") {
    scor.innerHTML = "Score: -4";
  } else if (scor.textContent == "Score: -6") {
    scor.innerHTML = "Score: -5";
  } else if (scor.textContent == "Score: -7") {
    scor.innerHTML = "Score: -6";
  } else if (scor.textContent == "Score: -8") {
    scor.innerHTML = "Score: -7";
  } else if (scor.textContent == "Score: -9") {
    scor.innerHTML = "Score: -8";
  } else if (scor.textContent == "Score: -10") {
    scor.innerHTML = "Score: -9";
  } else if (scor.textContent == "Score: -11") {
    scor.innerHTML = "Score: -10";
  } else if (scor.textContent == "Score: 4") {
    scor.innerHTML = "Score: 5";
  } else if (scor.textContent == "Score: 5") {
    scor.innerHTML = "Score: 6";
  } else if (scor.textContent == "Score: 6") {
    scor.innerHTML = "Score: 7";
  } else if (scor.textContent == "Score: 7") {
    scor.innerHTML = "Score: 8";
  } else if (scor.textContent == "Score: 8") {
    scor.innerHTML = "Score: 9";
  } else if (scor.textContent == "Score: 9") {
    scor.innerHTML = "Score: 10";
  } else if (scor.textContent == "Score: 10") {
    scor.innerHTML = "Score: 11";
  }
});


back.addEventListener("click", function () {
  third.style.display = "none";
  second.style.display = "block";
});
back.addEventListener("click", function () {
     if (scor.textContent == "score: 0") {
    scor.innerHTML = "Score: -1";
  } else if (scor.textContent == "Score: -1") {
    scor.innerHTML = "Score: -2"
  } else if (scor.textContent == "Score: -2") {
    scor.innerHTML = "Score: -3"
  } else if (scor.textContent == "Score: 1") {
    scor.innerHTML = "Score: 0";
  } else if (scor.innerHTML == "Score: 2") {
    scor.innerHTML = "Score: 1";
  }
});

back.addEventListener("click", function() {
       if (scor.textContent == "score: 0") {
    scor.innerHTML = "Score: -1";
  } else if (scor.textContent == "Score: -1") {
    scor.innerHTML = "Score: -2"
  } else if (scor.textContent == "Score: -2") {
    scor.innerHTML = "Score: -3"
  } else if (scor.textContent == "Score: 1") {
    scor.innerHTML = "Score: 0";
  } else if (scor.innerHTML == "Score: 2") {
    scor.innerHTML = "Score: 1";
  }
})


btn19.addEventListener("click", function() {
  if (scor.textContent == "score: 0") {
    scor.innerHTML = "Score: -1";
  } else if (scor.textContent == "Score: -1") {
    scor.innerHTML = "Score: -2"
  } else if (scor.textContent == "Score: -2") {
    scor.innerHTML = "Score: -3"
  } else if (scor.textContent == "Score: 1") {
    scor.innerHTML = "Score: 0";
  }
});
btn21.addEventListener("click", function() {
    if (scor.textContent == "score: 0") {
    scor.innerHTML = "Score: 1";
  } else if (scor.textContent == "Score: 1") {
    scor.innerHTML = "Score: 2"
  } else if (scor.textContent == "Score: 2") {
    scor.innerHTML = "Score: 3"
  } else if (scor.textContent == "Score: -1") {
    scor.innerHTML = "Score: 0";
  }
});
btn10.addEventListener("click", function() {
    if (scor.textContent == "score: 0") {
    scor.innerHTML = "Score: -1";
  } else if (scor.textContent == "Score: -1") {
    scor.innerHTML = "Score: -2"
  } else if (scor.textContent == "Score: -2") {
    scor.innerHTML = "Score: -3"
  } else if (scor.textContent == "Score: 1") {
    scor.innerHTML = "Score: 0";
  } else if (scor.innerHTML == "Score: -3") {
    scor.innerHTML = "Score: -4";
  }
});


btn.addEventListener("click", function() {
  first.style.display = "none";
  second.style.display = "block";
});

correct.addEventListener("click", function() {
  if (scor.textContent == 0) {
    scor.innerHTML = "Score: 1";
  } else if (scor.textContent == "Score: -1") {
    scor.innerHTML = "Score: 0";
  } else if (scor.innerHTML == "Score: -2") {
    scor.innerHTML = "Score: -1";
  } else if (scor.innerHTML == "Score: 0") {
    scor.innerHTML = "Score: 1";
  }
});

back.addEventListener("click", function () {
  second.style.display = "none";
  first.style.display = "block";
});

wrong.addEventListener("click", function() {
  if (scor.textContent == 0) {
    scor.innerHTML = "Score: -1";
  } else if (scor.textContent == "Score: -1") {
    scor.innerHTML = "Score: -2"
  } 
  
});

non.addEventListener("click", function() {
   if (scor.textContent == 0) {
    scor.innerHTML = "Score: -1";
  } else if (scor.textContent == "Score: -1") {
    scor.innerHTML = "Score: -2"
  } 
});


continu.addEventListener("click", function() {
  if (first.style.display == "none" && second.style.display == "none") {
    second.style.display = "block";
  } else if (second.style.display == "block") {
    third.style.display = "block";
    second.style.display = "none";
  } else if (four[0].style.display === "none" && second.style.display === "none")  {
    four[0].style.display = "block";
    third.style.display = "none";
  }
});



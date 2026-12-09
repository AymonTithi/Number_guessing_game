let heading = document.getElementById("heading");
let playerInput = document.getElementById("playerInput");
let submit = document.getElementById("submit");
let errorMsg = document.getElementById("errorMsg");
let firstCard = document.getElementById("firstCard");
let secondCard = document.getElementById("secondCard");
let playerName = document.getElementById("playerName");
let numberInput = document.getElementById("numberInput");
let letsPlay = document.getElementById("letsPlay");
let secondErrorMsg = document.getElementById("secondErrorMsg");
let thirdCard = document.getElementById("thirdCard");
let headingTwo = document.getElementById("headingTwo");
let secondPlayerInput = document.getElementById("secondPlayerInput");
let secondSubmit = document.getElementById("secondSubmit");
let thirdErrorMsg = document.getElementById("thirdErrorMsg");
let forthCard = document.getElementById("forthCard");
let secondPlayerName = document.getElementById("secondPlayerName");
let secondNumberInput = document.getElementById("secondNumberInput");
let secondLetsPlay = document.getElementById("secondLetsPlay");
let forthErrorMsg = document.getElementById("forthErrorMsg");
let fifthCard = document.getElementById("fifthCard");
let result = document.getElementById("result");
let startOver = document.getElementById("startOver");

let numberInfo;
let playerInfo;
let secondPlayerInputInfo;

submit.addEventListener("click", function (e) {
  e.preventDefault();

  playerInfo = playerInput.value;
  if (playerInfo == "") {
    errorMsg.style.display = "block";
  } else {
    firstCard.classList.remove("flex");
    firstCard.classList.add("hidden");
    secondCard.classList.remove("hidden");
    secondCard.classList.add("flex");
    playerName.innerText = playerInfo;
  }
});

letsPlay.addEventListener("click", function (e) {
  e.preventDefault();

  numberInfo = numberInput.value;
  if (numberInfo == "") {
    secondErrorMsg.style.display = "block";
  } else {
    thirdCard.classList.remove("hidden");
    thirdCard.classList.add("flex");
    secondCard.classList.remove("flex");
    secondCard.classList.add("hidden");
  }
});

secondSubmit.addEventListener("click", function (e) {
  e.preventDefault();

  secondPlayerInputInfo = secondPlayerInput.value;
  if (secondPlayerInputInfo == "") {
    thirdErrorMsg.style.display = "block";
  } else {
    secondPlayerName.innerText = secondPlayerInputInfo;
    forthCard.classList.remove("hidden");
    forthCard.classList.add("flex");
    thirdCard.classList.remove("flex");
    thirdCard.classList.add("hidden");
  }
});

secondLetsPlay.addEventListener("click", function (e) {
  e.preventDefault();

  let secondNumberInputInfo = secondNumberInput.value;

  if (secondNumberInputInfo == "") {
    forthErrorMsg.style.display = "block";
  } else if (numberInfo == secondNumberInputInfo) {
    fifthCard.classList.remove("hidden");
    fifthCard.classList.add("flex");
    forthCard.classList.remove("flex");
    forthCard.classList.add("hidden");
    result.innerHTML = `<span class='text-[#27ae60]'>Congratulation!</span> </br> <span class='text-[#6a89cc]'>The guessing number is ${numberInfo}</span> </br> ${secondPlayerInputInfo} won the game `;
  } else {
    fifthCard.classList.remove("hidden");
    fifthCard.classList.add("flex");
    forthCard.classList.remove("flex");
    forthCard.classList.add("hidden");
    result.innerHTML = `<span class='text-[#27ae60]'>Congratulation!</span> </br> <span class='text-[#6a89cc]'>The guessing number is ${numberInfo}</span> </br> ${playerInfo} won the game `;
  }
});

startOver.addEventListener("click", function (e) {
  e.preventDefault();

  firstCard.classList.remove("hidden");
  firstCard.classList.add("flex");
  playerInput.value = "";
  numberInput.value = "";
  secondPlayerInput.value = "";
  secondNumberInput.value = "";
});

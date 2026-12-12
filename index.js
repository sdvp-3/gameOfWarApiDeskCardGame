let deckId = "";
let computerScore =0
let myScore=0
const compScores = document.getElementById('compscores')
const myScores = document.getElementById('myscores')
const finalResult = document.getElementById('result')
console.log(deckId);
const nums = document.getElementById("remaining-numbers");
function handleClick() {
  fetch("https://apis.scrimba.com/deckofcards/api/deck/new/shuffle/")
    .then((res) => res.json())
    .then((data) => {
      console.log(data);
      deckId = data.deck_id;
      nums.textContent = `Remaining cards: ${data.remaining}`;

      buttonRender.disabled=false
    });
}

document.getElementById("new-deck").addEventListener("click", handleClick);

/**
 * Challenge
 *
 * Task: Using the saved deckId, draw 2 new cards from the deck
 *
 * Docs for original Deck of Cards API: https://deckofcardsapi.com/#draw-card
 * BaseUrl you'll use: https://apis.scrimba.com/deckofcards/api/deck/
 * (that will replace the base url of https://deckofcardsapi.com/api/deck/)
 * that you'll see in the deck of cards API docs.
 */
const buttonRender = document.getElementById("buttonren");
const sectionEl = document.getElementById("main-continer-for-cards");

buttonRender.addEventListener("click", () => {
  fetch(`https://apis.scrimba.com/deckofcards/api/deck/${deckId}/draw/?count=2`)
    .then((res) => res.json())
    .then((data) => {
      nums.textContent = `Remaining cards: ${data.remaining}`;

      sectionEl.children[1].innerHTML = `
 
<img src=" ${data.cards[0].image}" class="card" />
`;
      sectionEl.children[2].innerHTML = `
 
<img src=" ${data.cards[1].image}" class="card" />
`;
      document.getElementById("result").innerHTML = renderCards(
        data.cards[0],
        data.cards[1],
      );

      if (data.remaining === 0) {
        buttonRender.disabled = true;
        if(myScore>computerScore){
finalResult.textContent=`You won in the game with ${myScore} point`
}else if(myScore<computerScore) {
    finalResult.textContent=`The Computer won the game with ${computerScore} point`
}else{
    finalResult.textContent="It's tie game"
}
      }
    });
});

function renderCards(card1, card2) {
  const valueOptions = [
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "10",
    "JACK",
    "QUEEN",
    "KING",
    "ACE",
  ];

  const card1Index = valueOptions.indexOf(card1.value);
  const card2Index = valueOptions.indexOf(card2.value);


  if (card1Index > card2Index) {
    computerScore++
    compScores.textContent =computerScore
    return "Computer is Win!";
    
  } else if (card1Index < card2Index) {
    myScore++
    myScores.textContent=myScore
    return "You are Win!!";
  } else {
    return "War!";
  }


}

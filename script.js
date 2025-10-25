let tg = window.Telegram.WebApp;
tg.expand();

let coins = 0;
let xp = 0;

function play(action) {
  let resultText = "";
  let xpGain = 0;
  let coinGain = 0;

  if (action === "kick") {
    resultText = "🥅 Goal! What a strike!";
    xpGain = 30; coinGain = 100;
  } else if (action === "dribble") {
    resultText = "💨 Smooth dribble past the defender!";
    xpGain = 20; coinGain = 60;
  } else if (action === "defend") {
    resultText = "🧤 Great save!";
    xpGain = 15; coinGain = 50;
  }

  coins += coinGain;
  xp += xpGain;

  document.getElementById("stats").innerText = `Coins: ${coins} | XP: ${xp}`;
  document.getElementById("result").innerText = resultText;

  // Send data to backend bot
  tg.sendData(JSON.stringify({ action, xpGain, coinGain }));
}

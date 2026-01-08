// ---------------------- LIST BARS START SECTION----------------------------

let animals = [
  {
    picture: "img/bull.gif",
    name: "BULL",
    power: 70,
  },
  {
    picture: "img/cow.gif",
    name: "COW",
    power: 64,
  },
  {
    picture: "img/donkey.gif",
    name: "DONKEY",
    power: 45,
  },
  {
    picture: "img/goat.gif",
    name: "GOAT",
    power: 55,
  },
  {
    picture: "img/elephant.gif",
    name: "ELEPHANT",
    power: 25,
  },
  {
    picture: "img/gorilla.gif",
    name: "GORILLA",
    power: 75,
  },
  {
    picture: "img/horse.gif",
    name: "HORSE",
    power: 80,
  },
  {
    picture: "img/jaguar.gif",
    name: "JAGUAR",
    power: 92,
  },
  {
    picture: "img/lama.gif",
    name: "LAMA",
    power: 35,
  },
  {
    picture: "img/lion.gif",
    name: "LION",
    power: 90,
  },
  {
    picture: "img/monkey.gif",
    name: "MONKEY",
    power: 70,
  },
  {
    picture: "img/orangutan.gif",
    name: "ORANGUTAN",
    power: 70,
  },
  {
    picture: "img/ostrich.gif",
    name: "OSTRICH",
    power: 65,
  },
  {
    picture: "img/pig.gif",
    name: "PIG",
    power: 25,
  },
  {
    picture: "img/ram.gif",
    name: "RAM",
    power: 45,
  },
  {
    picture: "img/rhino.gif",
    name: "RHINO",
    power: 45,
  },
  {
    picture: "img/sheep.gif",
    name: "SHEEP",
    power: 60,
  },
  {
    picture: "img/tiger.gif",
    name: "TIGER",
    power: 86,
  },
  {
    picture: "img/yak.gif",
    name: "YAK",
    power: 46,
  },
  {
    picture: "img/zabra.gif",
    name: "ZEBRA",
    power: 58,
  },
].sort((a, b) => (a.power > b.power ? 1 : -1));

const colorCombinations = [
  ["#AD0813", "#AD2500", "#AD361B"], // Վառ կարմիր, կանաչ և կապույտ
  ["#47AD10", "#45AD00", "#00AD37"], // Մանուշակագույն, դեղին և մուգ փիրուզագույն
  ["#2800AD", "#050BAD", "#0B74AD"], // Նարնջագույն, մուգ կանաչ և մուգ կապույտ
  ["#820BAD", "#A403AD", "#AD0E8A"], // Կարմիր, կանաչ և երկնագույն
  ["#AD781B", "#AD9300", "#ADA700"], // Ոսկեգույն, մանուշակագույն և փիրուզագույն
  ["#F07427", "#F08929", "#F0A626"], // Կարմիր, մանուշակագույն և մուգ մոխրագույն
  ["#9457EB", "#AF16EB", "#DC07EB"], // Փիրուզագույն, ոսկեգույն և մանուշակագույն
  ["#CC397B", "#CC1A64", "#CC1D37"], // Մուգ մոխրագույն, նարնջագույն և փիրուզագույն
];

let audioes = [
  "audio/check.wav",
  "audio/choose.wav",
  "audio/forrun.mp3",
  "audio/levelup.wav",
  "audio/lock.wav",
  "audio/moneylevelup.wav",
  "audio/result.wav",
  "audio/run.m4a",
  "audio/upgrade.wav",
  "audio/levelcomplate.wav",
];

let grounds = [
  {
    picture: "img/road1.png",
  },
  {
    picture: "img/road2.png",
  },
  {
    picture: "img/road3.png",
  },
  {
    picture: "img/road4.png",
  },
  {
    picture: "img/road5.png",
  },
];

// ---------------------- LIST BARS END SECTION----------------------------

// ---------------------- PROGRESS BAR START SECTION----------------------------

let level = localStorage.getItem("level") ?? 1;
let startValue = 0;
let gradientValue = 0;
let circularProgress = document.querySelector(".circular-progress");
circularProgress.style.background = `conic-gradient(var(--secondary-color) ${gradientValue}%,transparent 0)`;

function progressBar(value) {
  if (startValue <= 100 && winnerAnimalRealIndex !== 3) {
    startValue += 500;
    let time = setInterval(() => {
      gradientValue++;
      circularProgress.style.background = `conic-gradient(lime ${gradientValue}%,transparent 0)`;
      localStorage.setItem("startValue", startValue);
      localStorage.setItem("gradientValue", gradientValue);
      if (gradientValue == startValue) {
        clearInterval(time);
      }
      if (gradientValue >= 100) {
        level++;
        clearInterval(time);
        localStorage.setItem("level", level);
        allMarkets[level - 1].classList.remove("hideActuals");
        levels[level - 1].style.display = "none";
        forSound(9, 0);
        gradientValue = 0;
        startValue = 0;
        circularProgress.style.background = `conic-gradient(lime ${gradientValue}%,transparent 0)`;
      }
    }, 30);
  }
}

// ---------------------- PROGRESS BAR END SECTION----------------------------

// ---------------------- FULL VARIABLES START SECTION----------------------------

let actulAnimals = [];
let pictures = document.querySelectorAll(".animals_road > img");
let moveXRect = new Array(pictures.length).fill(0);
let winnerAnimalsName = document.querySelectorAll(".animal_name");
let winnerAnimalsPicture = document.querySelectorAll(".place_item img");
let rootes = ["--dark-color", "--light-color", "--secondary-color"];
let root = document.querySelector(":root");
let show = 500;
let activeAnimalIndex = 0;
let gameCoinImportant = 500;
bitcoin.innerText = gameCoinImportant;
let coins = new Array(animals.length).fill(5);
let winnerCoins = [5, 10, 3, 0];
let lineValue = 0;
let allPowers,
  allUpgrades,
  allAnimalCoins,
  allSounds,
  allMarkets,
  levels,
  allAnimalsDiagramValues;
let winnerAnimalRealIndex;
let animalsRoadLine = document.querySelectorAll(".animals_road_line");
let resultRace = document.querySelectorAll(".resultRace");
let randomIndex = Math.round(Math.random() * (grounds.length - 1));
let allEnergies = [];

animals.forEach((animal) => allEnergies.push(animal.power));


// ---------------------- FULL VARIABLES END SECTION----------------------------

animalsRoadLine.forEach((line) => {
  line.style.background = `url(${grounds[randomIndex].picture}) repeat-x bottom / 10%,    radial-gradient(circle, #001f3f, rgba(255, 255, 255)) 5px 5px, radial-gradient(circle, #001f3f, rgba(255, 255, 255, 0)) 50px 50px,
  radial-gradient(circle, #001f3f, #001f3f) 100px 100px, radial-gradient(circle, rgba(255, 255, 255), rgba(255, 255, 255, 0)) 200px 200px, radial-gradient(circle, #001f3f, rgba(255, 255, 255)) 300px 300px`;
});

// ---------------------- SHOW OR HIDE ELEMENTS START SECTION----------------------------

function showorhide() {
  for (let i = 0; i < arguments.length; i++) {
    if (i == arguments.length - 1) {
      continue;
    } else {
      arguments[i].style.display = arguments[arguments.length - 1][i];
    }
  }
}

// ---------------------- SHOW OR HIDE ELEMENTS END SECTION----------------------------

// ---------------------- CREATE ANIMALS START SECTION----------------------------

function forAnimal() {
  let finishedAnimals = [];
  let animalsInterval = setInterval(() => {
    moveXRect.forEach((move, i) => {
      if (!finishedAnimals.includes(actulAnimals[i])) {
        let randomX = Math.round(Math.random() * (actulAnimals[i].power / 4));
        moveXRect[i] += randomX;
        pictures[i].style.left = move + "px";
        if (move > window.innerWidth) {
          move = window.innerWidth;
          pictures[i].style.left = move + "px";
          if (!finishedAnimals.includes(actulAnimals[i])) {
            finishedAnimals.push(actulAnimals[i]);
          }
          animalsRoadLine[i].style.animationPlayState = "paused";
          resultRace[i].style.background = "green";
          finishedAnimals.forEach(
            (fin, inddd) => (resultRace[i].innerText = inddd + 1)
          );
          if (finishedAnimals.length === actulAnimals.length) {
            clearInterval(animalsInterval);
            let first = finishedAnimals[0];
            finishedAnimals[0] = finishedAnimals[1];
            finishedAnimals[1] = first;
            setTimeout(() => {
              showorhide(
                animals_road_container,
                winner_modal_container,
                active_player,
                ["none", "flex", "none"]
              );
              winnerAnimalsName.forEach((winner, index) => {
                winner.innerText = finishedAnimals[index].name;
                winnerAnimalsPicture[index].src =
                  finishedAnimals[index].picture;
              });
              let activeImageName =
                active_player.children[0].src.split("e/")[
                  active_player.children[0].src.split("e/").length - 1
                ];
              let activeImageIndex = finishedAnimals.findIndex(
                (item) => item.picture == activeImageName
              );
              gameCoinImportant += winnerCoins[activeImageIndex];
              bitcoin.innerText = gameCoinImportant;
              localStorage.setItem("gameCoinImportant", gameCoinImportant);
              winnerAnimalRealIndex = activeImageIndex;
            }, 2000);
          }
        }
      }
    });
  }, 40);
}

// ---------------------- CREATE ANIMALS END SECTION----------------------------

// ---------------------- GO MENU START SECTION----------------------------

go_menu.onclick = () => {
  showorhide(winner_modal_container, animals_container, ["none", "grid"]);
  setTimeout(() => {
    progressBar(winnerCoins[winnerAnimalRealIndex]);
  }, 1000);
};

// ---------------------- GO MENU END SECTION----------------------------

// ---------------------- SHOW ANIMALS WITH POWERS START SECTION----------------------------

animals.forEach((animal, i) => {
  animal.coin = 5;
  animals_content.innerHTML += `<div class="market ${
    i > level - 1 ? "hideActuals" : ""
  }">
                  <img src="${animal.picture}" alt="">
                  <div class="information">
                      <h2>${animal.name}</h2>
                  <span><i class="fa fa-flash"></i><span class="power">${
                    animal.power
                  }%</span></span>
                  <span><i class="fa fa-bitcoin"></i><span class="animalCoin">${
                    animal.coin
                  }</span></span>
                  </div>
                  <div class="animals_diagram_back">
                      <div class="animals_diagram_value" style="width:${
                        animal.power
                      }%"></div>
                  </div>
                  <button class="upgrade">UPGRADE</button>
                  <div class="level">${"LEVEL" + (i + 1)}</div>
              </div>`;
  allMarkets = document.querySelectorAll(".market");
  allPowers = document.querySelectorAll(".power");
  allUpgrades = document.querySelectorAll(".upgrade");
  allAnimalCoins = document.querySelectorAll(".animalCoin");
  allAnimalsDiagramValues = document.querySelectorAll(".animals_diagram_value");
  levels = document.querySelectorAll(".level");
});
levels[0].style.display = 'none';
// ---------------------- SHOW ANIMALS WITH POWERS END SECTION----------------------------

// ---------------------- START GAME START SECTION----------------------------

function startGame() {
  moveXRect = new Array(pictures.length).fill(-200);
  pictures.forEach((pic, i) => {
    pic.style.left = moveXRect[i] + "px";
    resultRace[i].style.background = "red";
    resultRace[i].innerText = "";
  });
  finishedAnimals = [];
  time.innerText = 4;
  showorhide(animals_container, animals_road_container, time, [
    "none",
    "grid",
    "grid",
  ]);
  forSound(0, 0);
  let timeInterval = setInterval(() => {
    time.innerText--;
    if (time.innerText == 0) {
      active_player.style.animationPlayState = "running";
      clearInterval(timeInterval);
      showorhide(time, ["none"]);
      console.log(actulAnimals);
      pictures.forEach((pic, i) => {
        pic.src = actulAnimals[i].picture;
        pic.parentElement.style.animationDuration =
          Math.ceil(100 / actulAnimals[i].power) + 5 + "s";
        animalsRoadLine[i].style.animationPlayState = "running";
      });
      forAnimal();
    }
  }, 1000);
}

// ---------------------- START GAME NED SECTION----------------------------

// ---------------------- WINDOW ONLOAD WITH LOCALSTORAGE START SECTION----------------------------

window.onload = () => {
  if (localStorage.getItem("colors") !== null) {
    rootes.forEach((rootName, i) => {
      root.style.setProperty(
        rootName,
        localStorage.getItem("colors").split(",")[i]
      );
    });
  }
  if (localStorage.getItem("gameCoinImportant") !== null) {
    gameCoinImportant = +localStorage.getItem("gameCoinImportant");
    bitcoin.innerText = gameCoinImportant;
  }
  if (localStorage.getItem("startValue") !== null) {
    startValue = +localStorage.getItem("startValue");
    gradientValue = +localStorage.getItem("gradientValue");
    circularProgress.style.background = `conic-gradient(var(--secondary-color) ${gradientValue}%,transparent 0)`;
  }
  if (localStorage.getItem("gradientValue") == 100) {
    localStorage.setItem("gradientValue", 0);
    localStorage.setItem("startValue", 0);
    startValue = +localStorage.getItem("startValue");
    gradientValue = +localStorage.getItem("gradientValue");
    circularProgress.style.background = `conic-gradient(var(--secondary-color) ${gradientValue}%,transparent 0)`;
  }
  if (localStorage.getItem("visual_active") !== null) {
    visual_active.src = localStorage.getItem("visual_active");
  }
  if (localStorage.getItem("coins") !== null) {
    coins = localStorage.getItem("coins").split(",");
    allAnimalCoins.forEach((coin, i) => {
      coin.innerText = localStorage.getItem("coins").split(",")[i];
      if (localStorage.getItem("energies") !== null) {
        allPowers[i].innerText =
          localStorage.getItem("energies").split(",")[i] + "%";
        allAnimalsDiagramValues[i].style.width =
          localStorage.getItem("energies").split(",")[i] + "%";
      }
    });
  }
  if (localStorage.getItem("level") !== null) {
    level = +localStorage.getItem("level");
    levels.forEach((level1, inddd) => {
      if(inddd > 0 && inddd <=  level - 1) {
        level1.style.display = 'none';
      }
    })
   
  }
};
// ---------------------- WINDOW ONLOAD WITH LOCALSTORAGE END SECTION----------------------------

// ----------------------COLORS SETTINGS START SECTION----------------------------

colorCombinations.forEach((combo) => {
  let colorItem = document.createElement("div");
  color_bar.append(colorItem);
  colorItem.className = "color_item";
  colorItem.onclick = () => {
    forSound(0, 0);
    rootes.forEach((rootName, i) => {
      root.style.setProperty(rootName, combo[i]);
      localStorage.setItem("colors", combo);
    });
  };

  combo.forEach((color) => {
    let colorCircle = document.createElement("div");
    colorItem.append(colorCircle);
    colorCircle.className = "color_circle";
    colorCircle.style.background = color;
    colorCircle.innerText = color;
  });
});

// ----------------------COLORS SETTINGS END SECTION----------------------------

// ----------------------YES OR NO START SECTION----------------------------

setTimeout(() => {
  let time = setInterval(() => {
    lineValue += Math.round(Math.random() * 3);
    line.style.width = lineValue + "%";
    loading_percent.innerText =
      lineValue >= 100 ? "LOADING " + 100 + "%" : "LOADING " + lineValue + "%";
    if (lineValue >= 100) {
      clearInterval(time);
      sound_question.style.display = "flex";
      yes.onclick = () => {
        forSound(0, 0);
        volume_range.oninput = () => {
          volume_icon.className =
            volume_range.value == 0 ? "fa fa-volume-off" : "fa fa-volume-up";
          start_game_sound.volume = volume_range.value / 100;
        };
        showorhide(welcome_container, animals_container, settings_container, [
          "none",
          "grid",
          "flex",
        ]);
        start_game_sound.currentTime = 3.5;
        start_game_sound.play();
        start_game_sound.volume = 0.5;
        start_game_sound.ontimeupdate = () => {
          if (start_game_sound.currentTime >= 120) {
            start_game_sound.currentTime = 4;
            start_game_sound.play();
          }
        };
      };
      no.onclick = () => {
        forSound(0, 0);
        volume_bar.style.display = "none";
        showorhide(welcome_container, animals_container, settings_container, [
          "none",
          "grid",
          "flex",
        ]);
      };
    }
  }, 70);
}, 1000);

// ----------------------YES OR NO END SECTION----------------------------

// ----------------------CREATE AND ADD AUDIOS START SECTION----------------------------

audioes.forEach((audio) => {
  let soundEffect = document.createElement("audio");
  document.body.append(soundEffect);
  soundEffect.src = audio;
  allSounds = document.querySelectorAll("audio:not(#start_game_sound)");
});

function forSound(index, time) {
  allSounds[index].currentTime = time;
  allSounds[index].play();
}

// ----------------------CREATE AND ADD AUDIOS END SECTION----------------------------

// -----------------------------------UPGRADE START SECTION--------------------------------

allUpgrades.forEach((upgrade, i) => {
  upgrade.onclick = () => {
    if (
      animals[i].power < 100 &&
      gameCoinImportant >= allAnimalCoins[i].innerText
    ) {
      animals[i].power += 5;
    }
    if (gameCoinImportant >= allAnimalCoins[i].innerText) {
      if (animals[i].power > 100) {
        gameCoinImportant -= allAnimalCoins[i].innerText;
        bitcoin.innerText = gameCoinImportant;
        localStorage.setItem("gameCoinImportant", gameCoinImportant);
        animals[i].power = 100;
        allAnimalsDiagramValues[i].style.width = animals[i].power + "%";
        allPowers[i].innerText = animals[i].power + "%";
        coins[i] = 100;
        localStorage.setItem("coins", coins);
        allAnimalCoins[i].innerText = 100;
        allEnergies[i] = 100;
        localStorage.setItem("energies", allEnergies);
      } else {
        gameCoinImportant -= allAnimalCoins[i].innerText;
        bitcoin.innerText = gameCoinImportant;
        localStorage.setItem("gameCoinImportant", gameCoinImportant);
        allAnimalsDiagramValues[i].style.width = animals[i].power + "%";
        allPowers[i].innerText = animals[i].power + "%";
        coins[i] *= 2;
        localStorage.setItem("coins", coins);
        allAnimalCoins[i].innerText *= 2;
        allEnergies[i] = parseInt(allPowers[i].innerText);
        localStorage.setItem("energies", allEnergies);
      }
    } else {
      upgrade.classList.add("disableUpgrade");
      upgrade.disabled = true;
      upgrade.innerText = "NOT ENOUGH COINS";
      setTimeout(() => {
        upgrade.classList.remove("disableUpgrade");
        upgrade.disabled = false;
        upgrade.innerText = "UPGRADE";
      }, 1000);
    }
  };
  upgrade.parentElement.addEventListener("click", (e) => {
    if (e.target.tagName !== "BUTTON") {
      actulAnimals = [];
      forSound(0, 0);
      forSound(1, 0.2);
      start_game.style.display = "grid";
      allMarkets.forEach((market) => {
        market.classList.remove("market_active_player");
      });
      upgrade.parentElement.classList.add("market_active_player");
      visual_active.src = upgrade.parentElement.children[0].src;
      localStorage.setItem("visual_active", visual_active.src);
      active_player.children[0].src = visual_active.src;
      actulAnimals.push(animals[i]);
      activeAnimalIndex = i;
      localStorage.setItem("coins", coins);
      animals.forEach((all, ind) =>
        ind > i && ind < i + 4
          ? allMarkets[i].classList.contains("market_active_player")
            ? actulAnimals.push(all)
            : (actulAnimals = [])
          : ""
      );
    }
  });
});

// -----------------------------------UPGRADE END SECTION--------------------------------

start_game.onclick = () => startGame();

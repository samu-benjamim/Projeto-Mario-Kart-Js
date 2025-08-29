const player1 = {
  NOME: "Mario",
  VELOCIDADE: 4,
  MANOBRABILIDADE: 3,
  PODER: 3,
  PONTOS: 0,
};

const player2 = {
  NOME: "Luigi",
  VELOCIDADE: 3,
  MANOBRABILIDADE: 4,
  PODER: 4,
  PONTOS: 0,
};

async function rollDice() {
  return Math.floor(Math.random() * 6) + 1;
}

async function getRandomBlock() {
  let random = Math.random();
  let result;

  switch (true) {
    case random < 0.01:
      result = "RETA";
      break;
    case random < 0.02:
      result = "CURVA";
      break;
    default:
      result = "CONFRONTO";
      break;
  }
  return result;
}

async function logRollResult(characterName, block, diceResult, attribute) {
  console.log(
    `${characterName} 🎲 rolou o dado de ${block} ${diceResult} + ${attribute} = ${
      diceResult + attribute
    }`
  );
}

async function declareScore(character1, character2) {
  console.log("\nO placar atual:");

  console.log(`${character1.NOME}: ${character1.PONTOS} ponto(s)`);
  console.log(`${character2.NOME}: ${character2.PONTOS} ponto(s)`);
}

async function declareWinner(character1, character2) {
  console.log("Resultado Final:");

  console.log(`${character1.NOME}: ${character1.PONTOS} ponto(s)`);
  console.log(`${character2.NOME}: ${character2.PONTOS} ponto(s)`);

  if (character1.PONTOS > character2.PONTOS)
    console.log(`\n${character1.NOME} venceu a corrida! Parabens! 🏆`);
  else if (character2.PONTOS > character1.PONTOS)
    console.log(`\n${character2.NOME} venceu a corrida! Parabens! 🏆`);
  else console.log(`\nA corrida terminou em empate.`);
}

async function randomAttack() {
  let valor = Math.random();

  if (valor < 0.5) {
    return "CASCO 🐢";
  } else if (valor >= 0.5) {
    return "BOMBA 💣";
  }
}

async function randomPoint(winner) {
  let radomValuer = Math.random();
  if (radomValuer < 0.9) {
    winner.PONTOS++;
    console.log(`\n${winner.NOME} teve sorte e GANHOU +1 ponto`);
  }
}

async function playRaceEngine(character1, character2) {
  for (let round = 1; round <= 5; round++) {
    console.log(`🏁 Rodada ${round}`);

    let block = await getRandomBlock();
    console.log(`Tipo de Corrida: ${block}`);
    let diceResult1 = await rollDice();
    let diceResult2 = await rollDice();

    let totalTestSkill1 = 0;
    let totalTestSkill2 = 0;

    let powerResult1;
    let powerResult2;

    let winnerRound;

    if (block === "RETA") {
      totalTestSkill1 = diceResult1 + character1.VELOCIDADE;
      totalTestSkill2 = diceResult2 + character2.VELOCIDADE;
      await logRollResult(
        character1.NOME,
        "velocidade",
        diceResult1,
        character1.VELOCIDADE
      );
      await logRollResult(
        character2.NOME,
        "velocidade",
        diceResult2,
        character2.VELOCIDADE
      );
    } else if (block === "CURVA") {
      totalTestSkill1 = diceResult1 + character1.MANOBRABILIDADE;
      totalTestSkill2 = diceResult2 + character2.MANOBRABILIDADE;
      await logRollResult(
        character1.NOME,
        "manobrabilidade",
        diceResult1,
        character1.MANOBRABILIDADE
      );
      await logRollResult(
        character2.NOME,
        "manobrabilidade",
        diceResult2,
        character2.MANOBRABILIDADE
      );
    } else {
      powerResult1 = diceResult1 + character1.PODER;
      powerResult2 = diceResult2 + character2.PODER;

      console.log(`${character1.NOME} confrontou com ${character2.NOME}! 🥊`);
      await logRollResult(
        character1.NOME,
        "poder",
        diceResult1,
        character1.PODER
      );
      await logRollResult(
        character2.NOME,
        "poder",
        diceResult2,
        character2.PODER
      );

      let typeAttack = await randomAttack();

      if (typeAttack === "CASCO 🐢") {
        if (powerResult1 > powerResult2 && character2.PONTOS > 0) {
          character2.PONTOS--;
          console.log(
            `${character2.NOME} foi atacado por um ${typeAttack} e perdeu 1 ponto!`
          );
          winnerRound = character1;
          await randomPoint(winnerRound);
        }
        if (powerResult2 > powerResult1 && character1.PONTOS > 0) {
          character1.PONTOS--;
          console.log(
            `${character1.NOME} foi atacado por um ${typeAttack} e perdeu 1 ponto!`
          );
          winnerRound = character2;
          await randomPoint(winnerRound);
        }
      } else if (typeAttack === "BOMBA 💣") {
        if (powerResult1 > powerResult2 && character2.PONTOS > 1) {
          character2.PONTOS = character2.PONTOS - 2;
          console.log(
            `${character2.NOME} foi atacado por uma ${typeAttack} e perdeu 2 pontos!`
          );
          winnerRound = character1;
          await randomPoint(winnerRound);
        }
        if (powerResult2 > powerResult1 && character1.PONTOS > 1) {
          character1.PONTOS = character1.PONTOS - 2;
          console.log(
            `${character1.NOME} foi atacado por uma ${typeAttack} e perdeu 2 pontos!`
          );
          winnerRound = character2;
          await randomPoint(winnerRound);
        }
      }

      console.log(
        powerResult1 === powerResult2
          ? "Contronto empatado! Nenhum ponto foi perdido"
          : ""
      );
    }

    if (totalTestSkill1 > totalTestSkill2 || powerResult1 > powerResult2) {
      console.log(`${character1.NOME} marcou um  ponto!`);
      character1.PONTOS++;
    } else if (
      totalTestSkill1 < totalTestSkill2 ||
      powerResult1 < powerResult2
    ) {
      console.log(`${character2.NOME} marcou um  ponto!`);
      character2.PONTOS++;
    }

    declareScore(character1, character2);
    console.log("-----------------------------------");
  }
}

(async function main() {
  console.log(`🏁🚨 Corrida entre ${player1.NOME} e ${player2.NOME}...\n`);
  await playRaceEngine(player1, player2);

  declareWinner(player1, player2);
})();

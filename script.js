/* 
 * Called to Start Playing RPS (Rock, Papper or Scissors) Game
 * Initiated in the Browser Console
 * Takes Number of Rounds per Game as Parameter, Default is 5
 */
function playRPSGame(rounds=5)
{
	let winner = "";
	let computerWonRounds = 0;
	let userWonRounds = 0;

	let computerChoice = getComputerChoice();

	console.log("Winner is ", winner);

}

/*
 * Generate Random Non-zero digit or Integer Number [1, 9]
 */
function getRandomDigit() {
	let randomNumber = Math.random()
	let randomDigit = parseInt(randomNumber * 10)
	console.log(randomDigit)

	if (0 < randomDigit && randomDigit < 10) {
		return randomDigit
	} else
	{
		getRandomDigit()
	}
}

/*
 * Record Computer Choice That is Randomly Generated.
 */
function getComputerChoice()
{
	randomDigit = getRandomDigit()

	if (randomNumber < 4)
	{
		return "rock";
	} else if (randomNumber < 7)
	{
		return "papper";
	} else
	{
		return "scissors";
	}
}

let play = playRPSGame

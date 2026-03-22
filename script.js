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

	while (rounds > 0)
	{
		let computerChoice = getComputerChoice();
		let userChoice = getUserChoice();

		let roundWinner = getRoundWinner(userChoice, computerChoice);

		if (roundWinner === "none" || roundWinner === undefined)
		{
			rounds++;
		} else if (roundWinner === "user")
		{
			userWonRounds++;
		} else if (roundWinner === "computer")
		{
			computerWonRounds++;
		}

		console.log("Round Winner is ", roundWinner);
		rounds--;
	}

	if (userWonRounds > computerWonRounds)
	{
		winner = "User"
	} else
	{
		winner = "Computer"
	}
	console.log("Winner is ", winner);

}

/*
 * Generate Random Non-zero digit or Integer Number [1, 9]
 */
function getRandomDigit() {
	let randomNumber = Math.random();
	let randomDigit = parseInt(randomNumber * 10);

	if (0 < randomDigit && randomDigit < 10) {
		return randomDigit;
	} else
	{
		getRandomDigit();
	}
}

/*
 * Record Computer Choice That is Randomly Generated.
 */
function getComputerChoice()
{
	let randomDigit = getRandomDigit();

	if (randomDigit < 4)
	{
		return "rock";
	} else if (randomDigit < 7)
	{
		return "papper";
	} else
	{
		return "scissors";
	}
}

function getUserChoice()
{
	userChoice = prompt("What's your play? rock, papper or scissors?! ");

	return userChoice;
}

/*
 * Analyse user and Computer choice and Determine the winner
 */
function getRoundWinner(userChoice, computerChoice)
{
	if (userChoice === computerChoice)
	{
		return "none";
	} else if (userChoice === "rock")
	{
		if (computerChoice === "papper")
		{
			return "computer";
		} else
		{
			return "user";

		}
	} else if (userChoice === "papper")
	{
		if (computerChoice === "scissors")
		{
			return "computer";
		} else
		{
			return "user";
		}
	} else if (userChoice === "scissors")
	{
		if (computerChoice === "rock")
		{
			return "computer";
		} else
		{
			return "user";
		}
	}
}

let play = playRPSGame

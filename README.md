# RPS Game or Rock Papper Scissor Game

## Introduction
This is a game played with imaginary 3 Items.
Each Item is capable of destroying on of the Other 2 Remaining i.e: Rock wins Scissor, Papper wins Rock and Scissor wins Paper. The players generate randomly one of the 3 items. Depending on the Capability of these item we can decide who was the winner of that round. If it was a tie, the round is repeated.

## Description
This is a web based version of this Game. The user plays with the computer. They play straight 5 Rounds and the Overall winner is Congratulated. The Game can be repeated at Any Time. The Game is played in Console of the webpage. The Page Highlights and Explains Steps to play the Game in the console.

## Project Solution Proposal

### 1. Understanding
I am creating a Rock Papper Scissor Game. User interact with the computer in the Console. Each Game Is formed by 5 Rounds of Gamming.

### 2. Plan
This Game is Played in the Browser Console. The Page Shows The Instruction to Playing the Game. The Page is well styled and represented. Computer and User inputs a randomly generated word between Rock papper and scissor. Expected output is the winner and Result of Each Round and the winner and Total Result of All 5 Concecutive Rounds.

### 3. Pseudocode and Project's Subproject

Overall Project
---------------
a. Create an Empty HTML Page
b. Link to an external Javascript File
c. Create Javascript Functions and Codes
d. Add Layout to HTML Page
e. Link HTML Page to External CSS File
f. Style the HTML Page in the CSS File
g. Publish the Webpage

Javascript Code and Functions
-----------------------------
a. Declare a Function playRPSGame
    * Initialize rounds variable to 5
    * Initialize computerWonRounds variable to 0
    * Initialize userWonRounds variable to 0
    * Initialize winner variable to empty string
    * FOR rounds greater than 0
	- Generate a random non-zero digit integer number
	- Store Generated Number in randNum
	- Initialize roundWinner variable to store the Round Winner
	- Initialize computerChoice to Empty String, store computer's choice
	- Initialize userChoice to Empty string, store user's choice 
	- If
		i. randNum is less than 4, computerSide is "rock"
		ii. randNum less than 7, ComputerSide is "papper"
		iii. else, computerSide is "scissors"
	- End if
	- Get User Choice and Store in userChoice
	- If
		i. userChoice equals to computerChoice,
			> Print "This is a Tie!!!"
			> Repeat the Round
		ii. userChoice is "rock"
			> if computerChoice is "papper",
				~ print Computer is the Round winner
				~ increment computerWonRounds by 1
			> else,
				~ print User is the Round winner
				~ increment userWonRounds by 1
			> End IF
		iii. userChoice is "papper",
			> if computerChoice is "scissors",
				~ Computer is the Round winner
				~ increment computerWonRounds by 1
			>else,
				~ User is the Round winner
				~ increment userWonRounds by 1
			> End IF
		iv. userChoice is "scissors",
			> if computerChoice is "rock",
				~ Computer is the Round winner
				~ increment computerWonRounds by 1
			> else,
				~ User is the Round winner
				~ increment userWonRounds by 1
	- End If

```py
# Number Guessing game
import random as RM

startRange = int(input("Enter the start number: "))
endRange = int(input(f"{startRange} is a starting number, Enter the end number: "))

if (startRange > endRange):
    print(f"{startRange} is a bigger than {endRange}.")

randomNum = RM.randint(startRange, endRange)


def checkUserNum(answer):
    attempt = 0
    while True:
        userInput = int(input('Guess the Number: '))
        attempt = attempt + 1;
        if(answer == userInput):
            print(f"congratulations, your guess {userInput} & the answer is {answer} is a correct, you took {attempt} attempts")
            return
        elif (answer > userInput):
            print(f"Your answer {userInput} is low to than actual number, you used {attempt} attempts. try again.")
        else:
            print(f"Your answer {userInput} is high to than actual number, you used {attempt} attempts. try again.")

checkUserNum(randomNum)
```
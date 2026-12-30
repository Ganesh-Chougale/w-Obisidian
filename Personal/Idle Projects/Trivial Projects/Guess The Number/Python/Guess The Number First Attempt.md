```py
# Number Guessing game

# Number Guessing Game
import random as RM

startRange = int(input("Enter the start number: "))
endRange = int(input(f"{startRange} is the starting number. Enter the end number: "))

if startRange > endRange:
    print(f"Error: {startRange} is bigger than {endRange}.")
else:
    randomNum = RM.randint(startRange, endRange)

    def checkUserNum(answer):
        attempt = 0

        while True:
            userInput = int(input("Guess the Number: "))
            attempt += 1

            if answer == userInput:
                print(
                    f"Congratulations! Your guess {userInput} "
                    f"is correct. You took {attempt} attempts."
                )
                return

            elif answer > userInput:
                print(
                    f"Your guess {userInput} is too low. "
                    f"You have used {attempt} attempts. Try again."
                )

            else:
                print(
                    f"Your guess {userInput} is too high. "
                    f"You have used {attempt} attempts. Try again."
                )

    checkUserNum(randomNum)

```
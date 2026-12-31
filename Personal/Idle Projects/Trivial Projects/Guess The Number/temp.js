const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function getInput(question) {
    return new Promise((resolve) => {
        rl.question(question, (answer) => { resolve(answer); });
    });
}

function getRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

async function main() {

    try {
        // Get starting number
        let startRange = await getInput("Enter the start number: ");
        startRange = Number(startRange);

        if (!Number.isInteger(startRange)) {
            console.log("Error: Please enter a valid integer.");
            return;
        }

        // Get ending number
        let endRange = await getInput(`${startRange} is the start number. Enter the end number: `);
        endRange = Number(endRange);

        if (!Number.isInteger(endRange)) {
            console.log("Error: Please enter a valid integer.");
            return;
        }

        // Validate range
        if (endRange < startRange) {
            console.log("Error: End number cannot be smaller than start number.");
            return;
        }

        const randomNum = getRandomNumber(startRange, endRange);
        console.log(`Guess the Number Between ${startRange} to ${endRange}`);

    } finally {
        rl.close();
    }
}
main();
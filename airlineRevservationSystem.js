
const prompt = require('prompt-sync')();

let seats = new Array(10);

for (let index = 0; index < seats.length; index++) {
    seats[index] = false;
}

function displayBoardingPass(seatNumber, section) {
    console.log("\n========== BOARDING PASS ==========");
    console.log(`Seat Number: ${seatNumber}`);
    console.log(`Section: ${section}`);
    console.log("===================================");
}

function assignSeat(start, end, section) {

    for (let index = start; index < end; index++) {

        if (seats[index] === false) {

            seats[index] = true;

            displayBoardingPass(index + 1, section);

            return true;
        }
    }

    return false;
}

function reservations() {

    let totalSeats = 0;

    while (totalSeats < 10) {

        console.log("\nPlease type 1 for First Class");
        console.log("Please type 2 for Economy");

        let choice = Number(prompt("Enter your choice: "));

        if (choice === 1) {

            if (assignSeat(0, 5, "First Class")) {
                totalSeats++;
            } else {

                console.log("\nFirst Class is fully booked.");

                let response = prompt(
                    "Would you like an Economy seat instead? (yes/no): "
                );

                if (response.toLowerCase() === "yes") {

                    if (assignSeat(5, 10, "Economy")) {
                        totalSeats++;
                    } else {
                        console.log("Next flight leaves in 3 hours.");
                    }

                } else {
                    console.log("Next flight leaves in 3 hours.");
                }
            }

        } else if (choice === 2) {

            if (assignSeat(5, 10, "Economy")) {
                totalSeats++;
            } else {

                console.log("\nEconomy is fully booked.");

                let response = prompt(
                    "Would you like a First Class seat instead? (yes/no): "
                );

                if (response.toLowerCase() === "yes") {

                    if (assignSeat(0, 5, "First Class")) {
                        totalSeats++;
                    } else {
                        console.log("Next flight leaves in 3 hours.");
                    }

                } else {
                    console.log("Next flight leaves in 3 hours.");
                }
            }

        } else {
            console.log("Invalid selection! Please enter 1 or 2.");
        }
    }

    console.log("\nAll seats have been booked!");
    console.log("Next flight leaves in 3 hours.");
}

reservations();

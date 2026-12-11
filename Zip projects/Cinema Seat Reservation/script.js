const seats = [
  { seat: "A1", row: "A", reserved: false },
  { seat: "A2", row: "A", reserved: false },
  { seat: "A3", row: "A", reserved: false },
  { seat: "A4", row: "A", reserved: false },
  { seat: "A5", row: "A", reserved: false },
  { seat: "B1", row: "B", reserved: false },
  { seat: "B2", row: "B", reserved: false },
  { seat: "B3", row: "B", reserved: false },
  { seat: "B4", row: "B", reserved: false },
  { seat: "B5", row: "B", reserved: false },
  { seat: "C1", row: "C", reserved: false },
  { seat: "C2", row: "C", reserved: false },
  { seat: "C3", row: "C", reserved: false },
  { seat: "C4", row: "C", reserved: false },
  { seat: "C5", row: "C", reserved: false },
  { seat: "D1", row: "D", reserved: false },
  { seat: "D2", row: "D", reserved: false },
  { seat: "D3", row: "D", reserved: false },
  { seat: "D4", row: "D", reserved: false },
  { seat: "D5", row: "D", reserved: false },
];

const prices = { A: 2000, B: 1800, C: 1500, D: 1200 };

function reserveSeat(seats, seat) {
  for (let i = 0; i < seats.length; i++) {
    if (seats[i].seat == seat) {
      if (seats[i].reserved == false) {
        console.log(`Your reservation for ${seat} has been confirmed`);
        seats[i].reserved = true;
      } else {
        console.log(`Seat ${seat} is already reserved`);
      }
    }
  }
  return seats;
}

function cancelReservation(seats, seat) {
  for (let i = 0; i < seats.length; i++) {
    if (seats[i].seat == seat) {
      if (seats[i].reserved == true) {
        seats[i].reserved = false;
        console.log(`Your reservation for ${seat} has been cancelled`);
      }
    }
  }
  return seats;
}

function isAvailable(seats, seat) {
  for (let i = 0; i < seats.length; i++) {
    if (seats[i].seat == seat) {
      if (seats[i].reserved == false) {
        console.log(`Seat ${seat} is available`);
        return true;
      } else {
        console.log(`Seat ${seat} is already reserved`);
        return false;
      }
    }
  }
  return false;
}

function getAvailableSeats(seats) {
  let availableSeats = [];
  for (let i = 0; i < seats.length; i++) {
    if (seats[i].reserved == false) {
      availableSeats.push(seats[i]);
    }
  }
  return availableSeats;
}

function calculateRevenue(seats) {
  let total = 0;
  for (let i = 0; i < seats.length; i++) {
    if (seats[i].reserved == true) {
      total += prices[seats[i].row];
    }
  }
  return total;
}

// Tests
console.log(isAvailable(seats, "A1")); // true
reserveSeat(seats, "A1");
reserveSeat(seats, "A1"); // already reserved
reserveSeat(seats, "D2");
console.log(isAvailable(seats, "A1")); // false
console.log(calculateRevenue(seats)); // 3200
cancelReservation(seats, "A1");
console.log(calculateRevenue(seats)); // 1200
console.log(getAvailableSeats(seats).length); // 19

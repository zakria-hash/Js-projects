const users = [
  { id: 1, name: "Ali" },
  { id: 2, name: "Sara" },
  { id: 1, name: "Ali" },
  { id: 3, name: "Ahmed" },
  { id: 2, name: "Sara" },
];

const uniqueUsers = [];
const seenIds = new Set();

for (const user of users) {
  if (!seenIds.has(user.id)) {
    seenIds.add(user.id);
    uniqueUsers.push(user);
  }
}

console.log(uniqueUsers);

let uniqueuser = [];
let seenids = new set();

for (const user of users) {
  if (!seenids.has(user.id)) {
    seenids.add(user.id);
    uniqueuser.push(user);
  }
}
console.log(uniqueuser);

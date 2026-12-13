/*Cinema: Kino 10X
Movie: Space Crystal
Hall: 3
Time: 19:30*/
const cinemaName = "Kino 10X";
const movieTitle = "Space Crystal";
const hallNumber = 3;
const startTime = "19:30";
console.log("Cinema: " + cinemaName);
console.log("Movie: " + movieTitle);
console.log("Hall: " + hallNumber);
console.log("Time: " + startTime);

const viewerName = "Ana";
let rowNumber = 5;
let seatNumber = 12;
let ticketPrice = 15;
let isVip = false;
console.log(`===== ${cinemaName} =====
Movie: ${movieTitle}
Hall: ${hallNumber} | Time: ${startTime}
Guest: ${viewerName}
Seat: row ${rowNumber}, seat ${seatNumber}
Price: ${ticketPrice} GEL
VIP: ${isVip}
====================`);

//console.log(typeof movieTitle, typeof hallNumber, typeof startTime, typeof isVip);
let friendSeatNumber = 13;
let temp = seatNumber;
seatNumber = friendSeatNumber;
friendSeatNumber = temp;
console.log(`Your seat: ${seatNumber}, friend's seat: ${friendSeatNumber}`);


// ამ ცვლადების შეცვლა შესაძლებელია,რადგან(isVip და ticketPrice) დაწერილია let-ით და არა const-ით.
isVip = true;
ticketPrice = ticketPrice + 10;
console.log("--- after upgrade ---");
console.log(`===== ${cinemaName} =====
Movie: ${movieTitle}
Hall: ${hallNumber} | Time: ${startTime}
Guest: ${viewerName}
Seat: row ${rowNumber}, seat ${seatNumber}
Price: ${ticketPrice} GEL
VIP: ${isVip}
====================`);

const secondFriendPrice = 15;
const thirdFriendPrice = 15;
const groupTotal = ticketPrice + secondFriendPrice + thirdFriendPrice;
console.log(`Group total: ${groupTotal} GEL`);

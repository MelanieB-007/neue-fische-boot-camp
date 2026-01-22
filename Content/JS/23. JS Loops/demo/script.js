/* --------------------------------------- */
/* Übersicht & Struktur-Trennung */
console.log("-----------------------------");
console.log("1. while");

/* 1. Die while-Schleife */
/*
   Die while-Schleife führt den Codeblock so lange aus,
   wie die Bedingung wahr ist.
   Wichtig: Die Bedingung muss sich im Loop ändern,
   sonst droht die berühmte Endlosschleife ☕🔥
*/

// Beispiel 1 :
// Baut einen String immer weiter aus, bis er länger als 8 Zeichen ist
// let string = "a";
// while (string.length <= 8) {
//     console.log(string);
//     string += string;   // String verdoppeln
// }
// console.log(string);

// Beispiel 2: klassischer Zähler
let counter = 1;
while (counter <= 5) {
    console.log(counter); // Ausgabe: 1 bis 5
    counter++; // Erhöht den Zähler → verhindert Endlosschleife
}

/* --------------------------------------- */
console.log("-----------------------------");
console.log("2. for");

/* 2. Die for-Schleife */
// Beispiel:
// Durchläuft ein Array rückwärts
// const coaches = ["Felix", "Roland", "Florian", "Klaus"];
// for (let i = coaches.length - 1; i >= 0; i--) {
//     console.log("for schleife: ", coaches[i]);
// }

function makeNegative(numArr) {
    /*
		 Funktion: macht alle positiven Zahlen negativ,
		 negative Zahlen bleiben unverändert
	*/
    let newArr = [];

    // Klassischer Array-Durchlauf mit Index
    for (let i = 0; i <= numArr.length - 1; i++) {
        if (numArr[i] > 0) {
            newArr.push(-numArr[i]); // Positive Zahl umdrehen
        } else {
            newArr.push(numArr[i]); // Negative oder 0 übernehmen
        }
    }

    return newArr;
}

const arr = makeNegative([5, 7, 9, 5, 6, 7]);
console.log("negative numbers", arr);

/* --------------------------------------- */
console.log("-----------------------------");
console.log("3. for...in");

/* 3. Die for..in-Schleife */
/*
   for...in wird verwendet, um über die Schlüssel
   eines Objekts zu iterieren.
*/

const user = {
    name: "Alex",
    age: 28,
    email: "alex@gmail.com",
};

for (const key in user) {
    // key → Name der Eigenschaft
    // user[key] → Wert der Eigenschaft
    console.log(`${key.toUpperCase()} is ${user[key]}`);
}

// Zugriff auf Objekt-Eigenschaft per Bracket-Notation
const name = user["name"];

/* --------------------------------------- */
console.log("-----------------------------");
console.log("4. for...of");

/* 4. Die for..of-Schleife */
/*
   for...of ist ideal für Arrays und Iterables.
   Man bekommt direkt den Wert, nicht den Index.
*/

const coaches = ["Felix", "Roland", "Florian", "Klaus"];

for (const coach of coaches) {
    console.log("coach: ", coach);
}

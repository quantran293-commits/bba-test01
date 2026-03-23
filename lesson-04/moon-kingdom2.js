const player = [
    {name: "Mario", score: 850},
    {name: "Luigi", score: 1000},
    {name: "Peach", score: 900},
    {name: "Yoshi", score: 800},
    {name: "Quan", score: 777},
]

player.sort((a, b) => {
    if ( a.score < b.score) return 1;
    if ( a.score > b.score) return -1;
    return 0;
})

console.log(player);

for ( let i = 0; i < player.length ; i++) {
    let medal = "";

    if ( i ===0) medal = "🥇";
    else if ( i === 1) medal = "🥈";
    else if ( i === 2) medal = "🥉";

    console.log(`${i + 1} ${medal} ${player[i].name} ${player[i].score}`);
}

// [
//   { name: 'Luigi', score: 1000 },
//   { name: 'Peach', score: 900 },
//   { name: 'Mario', score: 850 },
//   { name: 'Yoshi', score: 800 },
//   { name: 'Quan', score: 777 }
// ]
// 1 � Luigi 1000
// 2 � Peach 900
// 3 � Mario 850
// 4  Yoshi 800
// 5  Quan 777

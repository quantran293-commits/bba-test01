let characters = [
  {name: "quan", level: 1, health: 100},
  {name: "linh", level: 2, health: 88},
  {name: "chi", level: 3, health: 222}
]

let charactersPowerUp = characters.map(function(char){
    return {
        name: char.name.toUpperCase(),
        level: char.level * 2,
        health: char.health * 3
    }
})

console.log(charactersPowerUp);

let possibleWinners = characters.filter(characters => characters.health >= 1000);
console.log(possibleWinners);
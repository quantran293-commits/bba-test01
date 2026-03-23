const playerName = "Mario";
let currentLives = 3;
const coins = [25,30,45]

function tinhTrungBinh (coins) {
    let tong = 0;

    for (let i = 0; i < coins.length; i++) {
        tong += coins[i];
    }
    return tong / coins.length;
}

function tinhVaIn (playerName, coins) {
    const average = tinhTrungBinh(coins);
    const total = average * coins.length;
    const remaining = total % 3;
    console.log("remaining", remaining)
}

tinhVaIn(playerName, coins);

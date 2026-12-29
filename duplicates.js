let fruits = ["🍏", "🍎", "🥭", "🍏", "🍅", "🍎"];

for (let i = 0; i < fruits.length; i++) {
    let count = 1;

    for (let j = i + 1; j < fruits.length; j++) {

        if (fruits[i] === fruits[j]) {
            count++;
        }
    }

    if (count > 1) {
        console.log(fruits[i] + " = " + count + " times");
    }
}
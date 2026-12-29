let items = ["🥕", "🍏", "🍎", "🥭", "🍅", "🍑"];
let vegetableList = ["🥕", "🍅"];
let fruitBasket = [];
let vegetableBasket = [];
for (let i = 0; i < items.length; i++) {
    let isVegetable = false;
    for (let j = 0; j < vegetableList.length; j++) {
        if (items[i] === vegetableList[j]) {
            isVegetable = true;
            break;
        }
    }
    if (isVegetable) {
        vegetableBasket.push(items[i]);
    } else {
        fruitBasket.push(items[i]);
    }
}
console.log("Fruits: ", fruitBasket.join(" "));
console.log("Vegetables:", vegetableBasket.join(" "));
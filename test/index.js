function calculateCartPrize(...num1) {
    return num1
}

// console.log(calculateCartPrize(200, 400, 600));


const user = {
    username: 'John Doe',
    price: 200,
}

function handleobject(anyobject){
    console.log(`username is ${anyobject.username} and price is ${anyobject.price}`);
}
// handleobject(user)
handleobject({
    username: 'jass',
    price: 300,
})

const NewArray = [1, 2, 3, 4, 5]
function handleArray(anyarray){
    return anyarray[1]
}
// console.log(handleArray(NewArray));
console.log(handleArray([200, 400, 500]));

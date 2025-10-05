//4. มี parameter มี return
function sumnumber(n1, n2){
    return n1+n2
}

function showHelloAndBye(Fname, Lname){
    console.log(`Hello ${Fname} ${Lname}`)
    return `Bye ${Fname} ${Lname}`
}

console.log(`10 + 20 =${sumnumber( 10, 20)}`); 

console.log(showHelloAndBye('Sombat', 'jaidee'));
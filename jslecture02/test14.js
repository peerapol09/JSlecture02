//3. ไม่มี parameter มี return
function showhello() {
    return 'Hello'
}

function showsmile() {
    console.log('smile')
    return '^-^'
}

function showsad() {
    console.log('sad')
    return 'T-T'
}

//call function
console.log(showhello())
console.log(showsmile())
let data =showsad()
console.log(data)
//call back function

function showhello() {
    console.log('hello...')
}

const hi = () =>{
    return 'hi...'
}

function WOW(p1, p2, p3, p4){
    console.log('-------------------------');
    console.log(p1);
    p2();
    console.log(p3());
    p4();
    console.log('-------------------------');
}   

WOW('sombat', showhello, hi, () => {console.log('ei ei');})
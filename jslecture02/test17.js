//arrow function
//ใช้หลักการเดียวกับ expassion function แต่ไม่มีชื่อ function

//named function
let data1 = () => {
    console.log(11111);
}

//anonymous function
let data2 = (n1, n2) =>{
    console.log(n1+n2);
    return 'WOW WOW WOW'
}

let data3 = (555)

data1()
console.log(data(100,200));
data1   = 'hello'
console.log(data1);

//กรณี parameter เป็น 1 ตัว ไม่ต้องใช้ ()
let info1 = param1 => {
    console.log(param1);
}

//กรณี คำสั่งการทำงานมีคำสั่งเดียว ไม่จำเป็นต้องใช้ {}
let info2 = param1 => console.log(param1);

let ifo3 =() =>{
    return 111;
}

//กรณีที่คำสั่งการทำงานมีคำสั่งเดียว และเป็น return หากไม่ใช้ {} ต้องไม่มี return
let info4 = () => 111;
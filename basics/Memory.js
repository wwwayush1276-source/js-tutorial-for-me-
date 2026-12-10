// Stack and Heap
// Call by value:The copy is changed only the original value remains same
let name="Ayush Mishra";
let anotherName=name;
anotherName="Pragati";
console.log(name);
console.log(anotherName);
// Call by Reference:The original value is changed
let myInfo={
    name:"Ayush",
    email:"Ayush@gmail.com"
}
let anotherInfo=myInfo;
anotherInfo.email="Pragati@gmail.com";
console.log(myInfo.email);
console.log(anotherInfo.email);



    

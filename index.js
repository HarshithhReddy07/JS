// //VARIABLES-->let, const and var

// let full_name         //declaration
// full_name="Harshith"  //initialization

// // let full_name      //re-declaration -->we get error
// full_name="Sheela"      //it will execute this line as it is NEW VALUE
// console.log(full_name)

// var last_name
// last_name="Reddy"


// var last_name      //Here no error

// const profession="SOFTWARE DEVELOPER"
// profession="web dev"
// console.log(profession);



//// DATATYPES  //////-->
// Primitive--> boolean,null,undefined and Non-primitive datatypes-->objects,arrays

// let person               
// console.log(person)     //OUTPUT shows undefined cuz variable is not defined(garbage value)

// let person=null
// console.log(person);     //It shows null as it is an empty variable



//// OPERATORS ////
//ARITHMETIC--> +,-.%,/,//
//LOGICAL--> &&,||
//RELATIONAL--> "=="(loose equality:compares the values),===(strict equality:compare datatypes)

// let num1=10
// let num2="10"
// console.log(num1==num2);  //TRUE

// let num1=10
// let num2="10"
// console.log(num1===num2);  //False
// console.log(typeof num2);   //TO check the type of datatype



////// CONDITIONAL STATEMENTS //////
// let num1=10
// // if (num1>3){
// //     console.log("True");
// // }
// // else{
// //     console.log("False")
// // }

// //Ternary Operator --> condition ? statmnt1:stmnt2
// num1 > 3 ? console.log("True"):console.log("False");


//// FUNCTIONS ////
// function greet(){
//     console.log("Hello good morning")
// }
// greet()        //Function call


//Function Expression//
// let callfirst=function(){
//     console.log("Harshith Reddy")
// }
// callfirst()

///ARROW FUNCTION///
// let hello=()=>{
//     console.log("hiii")
// }
// hello()


///Parameters and arguments////

// function sum(a,b){       //a,b are parameters
//     console.log(a+b);
// }
// sum(2,3)                  //2,3 are arguments



///// ARRAYS //////
// let arr1=[1,true,"hello"]

// // console.log(arr1);
// // console.log(arr1[0]);    //get the element using index values

// arr1[0]="2"                 //to change the value in the array
// console.log(arr1);


////METHODS///--. it is a function which is executed on object
// push(), pop(),slice()

// let arr2=[1,2,3,4,5,6]
// // arr2.push(7)          //adds element at last
// // // console.log(arr2);
// // arr2.pop()                //Removes last element
// let newarr2=arr2.slice(0,4)               
// console.log(newarr2);


/// map method ////
// arr2.map((ele,index)=>{
//     console.log(ele,index)
    
// })

// let newarr2=arr2.map((ele,index)=>{
//     // console.log(ele,index)
//     return ele*2             // return is used to return the modified elements
// })
// console.log(newarr2);


///implicit return//
// let newarr2=arr2.map((ele,index)=>ele/2)  //in a single line without using return
// console.log(newarr2)



// let arr2=[1,2,3,4,5,6]
// ///filter method
// let newarr2=arr2.filter((ele,index)=>{
//     return ele<5
// })
// console.log(newarr2);


// let arr2=[1,2,3,4,5,6]
// ///find method
// let newarr=arr2.find((ele,index)=>{
//     return ele===3
// })
// console.log(newarr);

////OBJECTS///
// {
//     key:value
// }

// let laptopObj={
//     name:"Dell",
//     core:"i8",
//     cost:100000,
//     executeFn:()=>{
//         console.log("Obj is executed.");
        
//     },
// };
// using dot notation and [] notattion , we can acess the keys
// console.log(laptopObj.name);    //dot notation
// console.log(laptopObj["core"])   //[] notation
// console.log(laptopObj.executeFn);
// console.log(laptopObj.executeFn());  //"()" used to call the block of code here.

// laptopObj.executeFn()    //obj name and method name



// let arr=[0,1,2,3,4,5,6,7]
// console.log(arr.length);    //length of array

 
// let laptopObj={
//     name:"Dell",
//     core:"i8",
//     cost:100000,
//     executeFn:()=>{
//         console.log("Obj is executed.");
        
//     },
// };
// laptopObj.name="Apple"   
// laptopObj["cost"]=150000   //Changing values using and [] notations
// console.log(laptopObj);


//for in --> to iterate the objects 
//for each -->to iterate the arrays

// let laptopObj={
//     name:"Dell",
//     core:"i8",
//     cost:100000,
//     executeFn:()=>{
//         console.log("Obj is executed.");
        
//     },
// };
// /////for in /////
// for(let eachKey in laptopObj){
//     // console.log(eachKey);   //key values
//     console.log(laptopObj[eachKey]);   //to get values of the keys
//     console.log(laptopObj.eachKey)     //cant access values using dot notation(undefined)    
// }


//// for each /////
// let arr=[1,2,3,4,5,6,7]
// arr.forEach((eachEle)=>{
//     console.log(eachEle);
// })                        



//////////////// ES6 CONCEPTS  ////////////////
/// --> let,arrow functions

//destructuring concept --> extract the values from an array
// let arr=[1,2,3,4,5,6,7]
// let [firstValue,secondValue]= arr
// console.log(firstValue,secondValue);

// let laptopObj={
//     name:"Dell",
//     core:"i8",
//     cost:100000,
//     executeFn:()=>{
//         console.log("Obj is executed.");
        
//     },
// };
// let {name,core} = laptopObj    /// destructuring of objects
// console.log(laptopObj);



//// TEMPLATE LITERALS /////

// let num1=1
// let num2=4
// console.log(`The sum of num1 and num2 is ${num1+num2}`);


/// REST OPERATOR -->  "..." ///
let arr=[1,2,3]
let arr2=[4,5,6]
let newarr=[...arr,...arr2]
console.log(newarr);


/// SPREAD OPERATOR --> "..."
function sum(...nums){
    console.log(nums);
}
sum(1,2)












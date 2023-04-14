
$.bp();
// //loadorder:0
// Array.prototype.map = function(callback, thisArg){
//   if (!typeof callback == "function"){throw new Error("TypeError - Callback is not a function!")};
//   var thisArg = this || thisArg;

//   var retVal = [];
//   for(var a = 0; a < this.length; a++){
//     retVal[a] = this[a];      
//   };

//   for(var i = 0; i < retVal.length; i++){
//       retVal[i] = callback(retVal[i], i, thisArg);
//     }
//     return retVal;
//   };                

// Array.prototype.forEach = function(callback, thisArg){
// if (!typeof callback == "function"){throw new Error("TypeError - Callback is not a function!")};
// var _thisArg = this || thisArg;
// for(var i = 0; i < _thisArg.length; i++){
//   _thisArg[i] = callback(_thisArg[i], i, thisArg);      
// };
// return _thisArg;
// };                

// Array.prototype.includes = function(value){
// for(var i = 0; i < this.length; i++){
//   if(this[i] == value){
//     return true;
//   }
// }
// return false;
// };

// Array.prototype.unique = function(){
// var result = new Array();
// for(var i = 0; i < this.length; i++){
//   var present = false;
//   for(var a = 0; a < result.length; a++){
//     if(this[i] === result[a]){
//       present = true;
//       break;
//     };
//   }
//   if(present){
//     continue;
//   }
//   result.push(this[i]);
// }
// return result;
// };

// Array.prototype.indexOf = function(element){
// for(var i = 0; i < this.length; i++){
//     if(this[i] === element){
//         return i;
//     };
// };
// return -1;
// };

// $.bp();


// // var a = new Array();
// // var start = 8;
// // var elements = [1,2,4,8];

// // 4 = R
// // 2 = h,v,r
// // 1 = m

// // ["8",
// // "44",
// // "422",
// // "4112",
// // "4211",
// // "41111",
// // "2222",
// // "22112",
// // "22211",
// // "221111",
// // "1121111",
// // "112112",8 = R1
// // "211211",
// // "1111112",
// // "2111111",
// // "2222",
// // "112112",
// // "211211",
// // "242",
// // "224",
// // "2222",
// // "11222",
// // "21122",
// // "22112",
// // "22211",
// // "11222",
// // "221111",
// // "112211",
// // "1111211",
// // "112112",
// // "211211",
// // "1111112",
// // "2111111",
// // "41111",
// // "11114",
// // "4211",
// // "1124",
// // "2114",
// // "4112",
// // "11411",
// // "2222",
// // "11111111",
// // "22112"]
// ["R1","RR","Rhh","Rmmh","Rhmm","Rmmmm","hhhh","hhmmh","hhhmm","hhmmmm","mmhmmmm","mmhmmh","hmmhmm","mmmmmmh","hmmmmmm","hRh","hhR","mmhhh","hmmhh","mmhhmm","mmmmhmm","mmmmR","mmhR","hmmR","mmRmm","mmmmmmmm","hhmmh8","Rvv","Rmmv","Rvmm","vvvv","vvmmv","vvvmm","vvmmmm","mmvmmmm","mmvmmv","vmmvmm","mmmmmmv","vmmmmmm","vRv","vvR","mmvvv","vmmvv","mmvvmm","mmmmvmm","mmvR","vmmR","vvmmv8","Rrr","Rmmr","Rrmm","rrrr","rrmmr","rrrmm","rrmmmm","mmrmmmm","mmrmmr","rmmrmm","mmmmmmr","rmmmmmm","rRr","rrR","mmrrr","rmmrr","mmrrmm","mmmmrmm","mmrR","rmmR"]
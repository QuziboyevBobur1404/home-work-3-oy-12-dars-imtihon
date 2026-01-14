// imtihon

// 1 masala 

//function rearrange(arr) {
//       let d = arr.sort((a, b) => a - b)
//       let c = d.reverse()
//       const sorted = [...arr].sort((a, b) => a - b);
//       const result = [];
//       let left = 0;
//       let right = sorted.length - 1
//       while (left <= right) {
//           if (left <= right) {
//               result.push(sorted[right])
//               right--
//           }
//           if (left <= right) {
//               result.push(sorted[left])
//               left++
//           }
//       }
//       return result
// }
// console.log(rearrange([3,1,4,1,5,9,2]))
// natija  [9,1,5,1,4,2,3]

// 2 masala 

// function finduniquewords(str) {
//     let result = []
//     let a = str.split(" ")
//     for (let i = 0; i < a.length; i++) {
//         if (!result.includes(a[i])) {
//             result.push(a[i])
//         }
//     }   
//     return result
// }
// console.log(finduniquewords("apple banana apple orange banana orange grape"));

// 3 masala 

// function findlongestword(arr) {
//    let result = []
//    let maxlength = 0
//    for (let i = 0; i < arr.length; i++) {
//       if (arr[i].length > maxlength) {
//           maxlength = arr[i].length
//           result = arr[i]
//       }
//    }
//    return result
// }
// console.log(findlongestword(["apple", "banana", "grapefruit", "kiwi"]));

// 4 masala 

// function multisrting(str, k) {
//     let result = ""
//   for (let i = 0; i < k; i++) {
//      result += str
//   }
//   return result
// }
// console.log(multisrting("salom", 3));

// 5 masala 

// function findcommonelements(arr1, arr2) {
//     let result = []
//     for (let i = 0; i < arr1.length; i++) {
//         for (let j = 0; j < arr2.length; j++) {
//            if (arr1[i] === arr2[j]) {
//                result.push(arr1[i])
//            }
//         }
//     }
//     return result 
// }
// console.log(findcommonelements([1,2,3,4,5], [4,5,6,7,8]));

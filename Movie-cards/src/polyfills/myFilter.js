
const myFilter = (arr, fn, output = []) => {
      arr.forEach((element) => {
        if(fn(element)) {
            output.push(element);
        }
      });
      return output;
}

const isEven = (num) =>{
     return num % 2 === 0; 
}

const arr = [5, 6, 7, 8, 9, 12];

console.log(myFilter(arr, isEven))
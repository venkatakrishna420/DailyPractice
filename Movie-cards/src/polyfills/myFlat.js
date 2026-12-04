
const arr = [1,2,3,4,5,[6,7],[8,9]]

//polyfills for Flat() method
const myFlat=(depth =1, arr, output = [] )=>{
    if(depth <= 0){
        output.push(arr)
        return output;
    }else{
        for(let i = 0; i < arr.length; i++ ) {
            const item = arr[i]
            if(Array.isArray(item)){
                myFlat(depth -1 , item ,output);
            }else{
                output.push(item)
            }
        }
    }
return output

}

console.log(myFlat(2, arr))
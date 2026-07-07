let promise=new Promise(function(resolve,reject){

})


//Executor Function 

// function(resolve,reject){
//     resolve()
//     reject()
// }



//State

//pending - Initially when the executor function start executing
//Fullfill-when the prosies resolved
//Reject -when promises rejected

/*

result :
   undefined - Initially when the state value is pending
   value - when resolve(value) is called
   error - when reject(error) is called
*/

// How promise are resolve and reject

let promise1=new Promise(function(resolve,reject){
    resolve("Hi i'm done")
})

let promise2=new Promise(function(resolve,reject){
    reject("Something is wrong here")
})


let promise3=new Promise(function(resolve,reject){
    resolve("Hi , I resolved this Promise")
    reject(new Error("Will this be ignored"))//Ignore
    resolve("Ignore")//Ignore
})

//Handeling Promise:

//.then()=>

    const promise4=new Promise(function(resolve,reject){
        resolve("Its resolve")
    })

    promise.then(
        (result)=>{console.log(result)},
        (error)=>{console.error(error)}
    )

//.catch()=>

     const promise5=new Promise(function(resolve,reject){
        reject("Its resolve")
    })

    promise.then(
        (result)=>{console.log(result)},
    ).catch(
        (error)=>{console.error(error)}
    )

//.finally()=>

    let loading=false
     const promise7=new Promise(function(resolve,reject){
        loading=true;
        reject("Its resolve")
    })

    promise.then(
        (result)=>{console.log(result)},
    ).catch(
        (error)=>{console.error(error)}
    ).finally(
        ()=>{loading=false}
    )


    //Promise Chanin :

    /*

    Rule 1 : Every promise gives you a .then() handeler method , 
             every reject promis provides you a .catch() handeler .
             
    Rule : 2 : You can do mainly three valuable things from the .then() method .
               You can return another promise (for async operation ) . You can return 
               any other value from a async operation . Lastly you can throw an error 
 
    Rule 3 : You can rethrow from the .catch() handeler to handel the error
             later . In this case , the control will go to the next closest 
             .catch() handeler .

    Rule 4 : Unlike .then() and .catc h() , finally() handeler doesn't process the 
             result value or error .It just passes the result as it is to the next handeler .

    */









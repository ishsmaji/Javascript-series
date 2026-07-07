console.log("Day-8")

//Execution Context

/*

1.Creation Phrase

1.Clobal Execution Context (anything and everything outside function)
\
2. Fist create Window object  and this object
\
3. this===window , true , pointing same memory object
|
*/

var name="isha"

function sayName(name)
{
    console.log(name)
}

/*

4. Allocate memory for variable name and memory sayName

5.name will be initialized by undefined

6. Function body will be placed directly to the memory

II . Execution Phrase

1. Assign value string to variable name 

2.

*/


// 2nd Example : Function Execution Context

var catName="Tomy"

function callName()
{
    console.log("Hey")
}

callName()

/*

GEC - Creation Phrase :

      name=undefined
      callName():allocate inmemory

      Execution Phase :

      name="Tomy"

      callName - execute

FEC(for callName()) :

      Creation Phase :

      Execution Phase :
      log() from console 

          FEC(log() for console)

          Creation phase 

          Execution Phase

*/


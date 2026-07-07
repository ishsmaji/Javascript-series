console.log("Day-17")

//DOM Type 

//document - Represent the entire page and it is the root node of the DOM tree.

console.log(document)
console.log(document.title)

//node - A generic term for any elements in the DOM tree . Element node , Text Node OR Attribute Node

// Element - A specific type of node that represent tag/element

//NodeList - An array of nodes 

//Attr - represents the attribute of a node.

//NameNodeMap - Collection of Attr

//by ID

let titleElem=document.getElementById("title");

console.log(titleElem)

//By Class

let infoElem=document.getElementsByClassName("info");
console.log(infoElem)//ArrayLike

// [...infoElem].forEach((element) => {
//     console.log(element)
// });

let ptagElem=document.getElementsByTagName("p")
console.log(ptagElem)


//Query Selector

let para=document.querySelector("p.info")
console.log(para)

let paras=document.querySelectorAll("p.info")
console.log(paras)

let heading=document.querySelector("#heading")
console.log(heading)


/*
 getElemntById(id)
 getElementByClassName(Class)
 getElementByTagName(TagName)
 querySelectorAlll(cssSelecetor)//NodeList
 querySelectorl(cssSelecetor)
*/

function highLight(){
    console.log("Highlight the text")

    let elements=document.querySelectorAll("p.info")

    elements.forEach((element) => {
        element.style.backgroundColor="yellow"
    });
}


function filterList()
{
    const inputElem=document.getElementById("searchInput")
    const input=inputElem.value;

    const items=document.querySelectorAll("ul#itemList li")

    items.forEach((item)=>{
        item.style.display=item.innerText.toLowerCase().includes(input.toLowerCase())?
        "block":"none "
    })
}

//Task -1 :

const divElem=document.getElementById('textdiv')

const text=divElem.innerText;
const wordArray=text.toLowerCase().split(" ");

const frequency={}

wordArray.forEach((word)=>{
    frequency[word]=(frequency[word]+1)||0;
})

let maxCount=0;
let maxchar="";

for(let char in frequency)
{
    if(frequency[char]>maxCount)
    {
        maxCount=frequency[char];
        maxchar=char;
    }
}

console.log(maxchar)
console.log(maxCount)

const paragraph=document.createElement('p')
paragraph.innerText=`{${maxchar} :${maxCount}}`
const section=document.querySelector('ul')
document.body.insertBefore(paragraph,section.nextElementSibling)



//Task - 2

const carElem=document.querySelectorAll('#cars li')

carElem.forEach((item,index)=>{
    if(index%2===0)
    {
        item.style.color="black";
        item.style.backgroundColor='white';
    }
    else{
        item.style.color="white";
        item.style.backgroundColor='black';
    }
})


//Task - 3 : 3. Write different ways we can access DOM and what they returns

/*
Method	                    Selects	     Returns
getElementById  	        One element	 Element	
getElementsByClassName	    Multiple     HTMLCollection	
getElementsByTagName	    Multiple	 HTMLCollection	
querySelector	            First match	 Element	
querySelectorAll	        All matches	 NodeList(forEach)	

*/


//Task - 4 : 

function replaceText()
{
    const paragraph=document.querySelector('#paragraph')
    let text=paragraph.innerText;
    text=text.replace(/JavaScript/g,'js')
    paragraph.innerText=text;
}


function countUniqueLinks()
{
    let links=document.querySelectorAll('a')
    const uniqueLinks=new Set();
    links.forEach((link)=>{
        uniqueLinks.add(link.href)
    })

    document.getElementById('resultoflinks').innerText=
    `Link is ${uniqueLinks.size} unique}`
}







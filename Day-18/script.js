console.log("Day-18")


//Creating Elements

{
    const pElem=document.createElement('p');
pElem.innerText="This ia text added by dynamically";
document.body.appendChild(pElem);
console.log(pElem)
}

//Insert Elements

const span=document.createElement('span')
span.innerText="This is DOM Manipulation Class"

const pElemtwo=document.querySelector('p')
document.body.insertBefore(span,pElemtwo)

//another example

const paragraph=document.createElement('p')
paragraph.innerText="This will be add before h3 Tag"
const section=document.querySelector('section')
document.body.insertBefore(paragraph,section.nextElementSibling)



//Modify Elemnt

{
    const pElem=document.querySelector('p')
    pElem.innerText="Hi , I'm <b>Isha</b>"

    const divElem=document.querySelector('div')
    console.log(divElem.innerText)
    console.log(divElem.textContent)
}

/*
  secruity Risk - Cross Site scripting (XSS)

*/


//Remove Elements

{
    const list=document.getElementById('myList')
    // const listitemremove=list.children[0];
    // list.removeChild(listitemremove)
    //list.innerText=""
    // list.textContent=""
    list.replaceChildren()
    document.getElementById('remove').remove();
}

//Read Write and remove Attributed

{
    const imageitem=document.querySelector('img')
    // console.log(imageitem,getAttribute('src'))

    imageitem.setAttribute('src','https://picsum.photos/200/300')
    imageitem.setAttribute('alt','random image')
}


//Traversing and Navigating DOM

{
    //parentElement and //parentNode

    const spanElem=document.getElementById('text')
    // console.log("Parent Element",spanElem.parentElement)
    // console.log("Parent Node",spanElem.parentNode)

    //children and childNode

    const mainItem=document.getElementById('main-id')
    // console.log("Children",mainItem.children)
    // console.log("Child Node",mainItem.childNodes)

    console.log("first child",mainItem.firstChild)
    console.log("First Element Child",mainItem.firstElementChild)

    const pElem=document.getElementById('something-id2')

    console.log("Next Sibling",pElem.nextSibling)
    console.log("Next Element Sibling",pElem.nextElementSibling)

     console.log("Previous Sibling",pElem.previousSibling)
    console.log("Next Element Sibling",pElem.previousElementSibling)

}

//Manipulating Id
{

    const pElem=document.getElementById('p-id')
    pElem.style.backgroundColor="pink"

}

//Manipulating Class

{
    const maindivElem=document.getElementById('main-id')
    // console.log(maindivElem.className)

    // maindivElem.className='secondary-class'
    // console.log(maindivElem.className)

    maindivElem.classList.replace("main-class","secondary-class")

    console.log("Does it have layout class",maindivElem.classList.contains("layout"))

    maindivElem.classList.toggle("layout")
    maindivElem.classList.toggle("layout")


}


//Controlling Visibility

{
    const maindivElem=document.getElementById('main-id')

    // maindivElem.style.display="none" //Remve whole existance
     
    // maindivElem.style.visibility="hidden"  // Element hide but space of div still there 

    maindivElem.style.opacity=0 //  same as visibility

}
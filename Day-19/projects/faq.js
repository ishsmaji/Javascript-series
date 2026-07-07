const faq=document.querySelector('.faq')


faq.addEventListener('click',(e)=>{
    if(e.target.classList.contains('question'))
    {
    e.stopPropagation()
    const curItem=e.target.parentElement;
    const curAnswer=curItem.querySelector('.answer')

    curAnswer.classList.toggle('show')
    }
})

document.addEventListener('click',function(){
    const allAnswer=document.querySelectorAll('.answer.show')

    allAnswer.forEach(answer=>answer.classList.remove('show'))
})


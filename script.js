const faqitems = document.querySelectorAll('.faq-item');
faqitems.forEach(item=>{
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', ()=>{
        item.classList.toggle('active');
    })
})
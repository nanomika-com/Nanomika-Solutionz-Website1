
const btn = document.querySelector('.menu-btn');
const links = document.querySelector('.nav-links');
if(btn && links){
  btn.addEventListener('click',()=>links.classList.toggle('open'));
}
document.querySelectorAll('.nav-links a').forEach(a=>{
  a.addEventListener('click',()=>links && links.classList.remove('open'));
});
document.querySelectorAll('form').forEach(form=>{
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const msg=form.querySelector('.form-msg');
    if(msg){ msg.textContent='Thank you. This prototype form is ready to be connected to your email/CRM.'; }
  });
});

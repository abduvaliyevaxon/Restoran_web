<script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>


const obtn=document.getElementById('openbtn')
const cbtn=document.getElementById('closebtn')
const sadeber=document.getElementById('sadeber')

obtn.addEventListener('click', ()=>{
  sadeber.classList.add('active')
})

cbtn.addEventListener('click', ()=>{
  sadeber.classList.remove('active')
})





window.addEventListener('scroll', function(){
  const header=this.document.querySelector('header');
  if (this.window.scrollY>20){
    header.classList.add('scrolled')
  }

  else{
    header.classList.remove('scrolled')
  }
})
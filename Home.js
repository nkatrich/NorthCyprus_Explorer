console.log(window.innerWidth); 
const likebut = document.querySelector(".like");
const dislikebut = document.querySelector(".dislike");
const likebutton = document.querySelector(".review");
const afterclickreview = document.querySelector(".afterreview");
const afterreviewinput = document.querySelector(".afterreviewinput");
const afterclicksubmit = document.querySelector(".submit");

    likebut.addEventListener("click", function() {
    likebutton.style.display = "none";
    afterclickreview.style.display = "inline-block";
}
)
    dislikebut.addEventListener("click", function() {
    likebutton.style.display = "none";
    afterreviewinput.style.display = "inline-block";
}
)
    afterclicksubmit.addEventListener("click", function() {
    afterreviewinput.style.display = "none";
    afterclickreview.style.display = "inline-block";
    })

const openmore = document.querySelector(".openmore");
const collegedoga = document.querySelector(".collegedoga");
const beatbeach = document.querySelector(".beatbeach");
const sokmar = document.querySelector(".sokmar");
const realestate = document.querySelector(".realestate");
const excursiontwo = document.querySelector(".excursiontwo");
const VNG = document.querySelector(".VNG");

    openmore.addEventListener("click", function() {
        openmore.style.display = "none";
        collegedoga.style.display = "inline-block";
        beatbeach.style.display = "inline-block";
        sokmar.style.display = "inline-block";
        realestate.style.display = "inline-block";
        excursiontwo.style.display = "inline-block";
        VNG.style.display = "inline-block";
    })

const supportbut = document.querySelector(".supportbut");

supportbut.addEventListener("mouseenter", function() {
    resetAnimation();
    supportbut.style.animation = "rotatehelpbut 0.45s 1";
})
supportbut,addEventListener("mouseleave", function() {

})
function resetAnimation() {
    supportbut.style.animation = 'none';
    supportbut.offsetHeight; 
    supportbut.style.animation = '';  
  }

let body = document.body;
let toggleTheme = document.querySelector(".sun-toggle");
let lightTheme = document.querySelector(".dark-theme");
let darkTheme = document.querySelector(".light-theme");


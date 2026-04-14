document.addEventListener("DOMContentLoaded", function(){
    
  window.addEventListener('scroll', function() {
       
    if (window.scrollY > 200) {
      document.getElementById('navbar_top').classList.add('fixed-top');
      // add padding top to show content behind navbar
      navbar_height = document.querySelector('.navbar').offsetHeight;
      document.body.style.paddingTop = navbar_height + 'px';
    } else {
      document.getElementById('navbar_top').classList.remove('fixed-top');
       // remove padding top from body
      document.body.style.paddingTop = '0';
    } 
  });
}); 



// ***************************************************************************** // 


$(document).on('ready', function() {
      
      $(".variable").slick({
        dots: false,
        infinite: true,
        variableWidth: true
      });
      $(".variable2").slick({
        dots: false,
        infinite: true,
        variableWidth: true
      });
      $(".lazy").slick({
        lazyLoad: 'ondemand', // ondemand progressive anticipated
        infinite: true
      });
    });


// ***************************************************************************** // 

$(function () {
  $('[data-toggle="tooltip"]').tooltip()
})


// ***************************************************************************** // 


  /* Simple appearence with animation AN-1*/
  function openNav() {
      document.getElementById("commentNav").style.width = "375px";
  }
  function closeNav() {
      document.getElementById("commentNav").style.width = "0";
  }
  /* Simple appearence with animation AN-1*/

// ***************************************************************************** // 


$('ul.dropdown-menu-save').on('click', function(event){
    // The event won't be propagated up to the document NODE and 
    // therefore delegated events won't be fired
    event.stopPropagation();
});


// ***************************************************************************** // 

// gets a reference to the heartDOm
const heartDOM = document.querySelector('.js-heart');

// initialized like to false when user hasnt selected
let liked = false;

// create a onclick listener
heartDOM.onclick = (event) => {
  // check if liked 
  liked = !liked; // toggle the like ( flipping the variable)
  
  // this is what we clicked on
  const target = event.currentTarget;
  
  if (liked) {
    // remove empty heart if liked and add the full heart
    target.classList.remove('far');
    target.classList.add('fas', 'pulse');
  } else {
    // remove full heart if unliked and add empty heart
    target.classList.remove('fas');
    target.classList.add('far');
  }
}

heartDOM.addEventListener('animationend', (event) => {
  event.currentTarget.classList.remove('pulse');
})

// ***************************************************************************** // 
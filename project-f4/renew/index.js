// alert('Wellcome to F4Team')


setTimeout(function(){
    alert(
    '\\\\\\ Wellcome to F4Team //////'
    );
} , 1000);


setTimeout(function(){
    alert(
        'Nếu đang dùng điện thoại hoặc Ipad thì nên xoay ngang để có thể trải nghiệm trang web này tốt hơn'
    )
}, 2000);


document.addEventListener("keydown", function (event){
    if (event.ctrlKey){
       event.preventDefault();
    }
    if(event.keyCode == 123){
       event.preventDefault();
    }
});
var error = 0;
var random = Math.floor(Math.random() * 101);
function send(){
    let arr = document.getElementsByTagName('input');
    let name = arr[0].value;
    let age = arr[1].value;
    console.log(arr);
    console.log(name);
    console.log(age);

    if (name =="" || age == "" ){
        alert('Nhập hết thông tin đi ku 😒😒😒😒');
        error = 2;
        return;
    }
    
    if(isNaN(age)){
        alert('Tuổi không được chứa kí tự chữ cái / kí tự đặc biệt 😒😒😒😒');
        error = 2;
        return;
    }

    else if(age == 0){
        alert('Tuổi không được bằng hoặc dưới 0');
        error = 2;
        return;
    }

    else{
        alert('Đã xác nhận thông tin, bấm nút "Tính điểm" để tính điểm của bạn!');
        error = 1;
        return;
    }
}

function showPoints(){
    if (error <= 1){
        document.getElementById("points").innerHTML = random + '%';
        return;
    }
    if (error > 1){
        document.getElementById("points").innerHTML = 'Lỗi đã xảy ra trong quá trình bạn nhập thông tin!';
        document.getElementById("error-code").innerHTML = 'Vui lòng sửa lỗi theo hướng dẫn ở trên!';
        document.getElementById("reset").innerHTML = 'Bấm "Reset điểm" để thử lại!';
        return;
    }
}

function reset(){
    document.getElementById("points").innerHTML= "";
    document.getElementById("error-code").innerHTML = "";
    document.getElementById("reset").innerHTML = "";
    error = 0;
    random = Math.floor(Math.random() * 101);
}
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700&family=Open+Sans&display=swap" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Kolker+Brush&display=swap" rel="stylesheet"> 
    <link rel="stylesheet" href="ai.css">
    <title>A.I đoán nhan sắc qua tên và tuổi</title>
</head>
<body>
    <div class="fullBody">
        <h1 id="text">Vui lòng nhập số tên và tuổi vào đây</h1>
            <section>
                <input type="text" placeholder="Tên của bạn" id="input">   <br>
                <input type="text" placeholder="Tuổi của bạn" id="input1">   <br>
                <button onclick="send()" type="submit" id="btn">Xác nhận</button> <br>
                <button onclick="reset()" type="submit" id="btn2">Reset điểm</button>
                <button onclick="showPoints()" id="btn2">Tính điểm</button>
                <p id="number">Xác suất đẹp trai của bạn: </p>
                <div id="points"></div>
                <div id="error-code"></div>
                <div id="reset"></div>
                <p id="caution">(Ghi chú: đây chỉ là xác suất, có thể sẽ ko chính xác)</p>
                <!-- <input type="text" placeholder="Tên của bạn" id="input">   <br> -->
                <!-- <button onclick="send()" type="submit" id="btn">Xác nhận tuổi</button> -->
            </section>

        <div class="under">
            <a href="/more.php" class = "Click-to-return" >Click to return</a>
        </div>

    </div> 
    <script src="ai.js"></script>
</body>
</html>
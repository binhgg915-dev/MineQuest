# minequest.bot<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>MineQuest</title>
<link rel="stylesheet" href="style.css">
</head>
<body>

<header class="top">
<h2>⛏️ MineQuest</h2>
<p>Level 1 • XP: 0/100</p>
</header>

<div class="card">
<img src="https://cdn-icons-png.flaticon.com/512/2909/2909762.png" width="120">

<h3>💰 Vàng</h3>
<h1 id="gold">0</h1>

<button onclick="mine()">⛏️ Đào quặng</button>
</div>

<div class="menu">
<button>🏆 Nhiệm vụ</button>
<button>📅 Điểm danh</button>
<button>🛒 Cửa hàng</button>
<button>👥 Mời bạn bè</button>
<button>👤 Hồ sơ</button>
</div>

<script src="script.js"></script>

</body>
</html>body{
background:#101820;
color:white;
font-family:Arial,sans-serif;
margin:0;
text-align:center;
}

.top{
background:#1d2d44;
padding:20px;
}

.card{
margin:20px;
padding:20px;
background:#243b55;
border-radius:20px;
}

button{
background:#ffb703;
color:black;
padding:15px 20px;
margin:8px;
border:none;
border-radius:10px;
font-size:16px;
}let gold = 0;

function mine(){
    gold++;
    document.getElementById("gold").innerText = gold;
}

.menu{
position:fixed;
bottom:0;
width:100%;
background:#1d2d44;
padding:10px;
}

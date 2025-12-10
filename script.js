let time = 25 * 60;
let timerInterval = null;

function start() {
    if(timerInterval != null) return;

    timerInterval = setInterval(function() {
        time--;
        update();

        if(time == 0) {
            clearInterval(timerInterval);
            alert("Done!");
        }
    }, 1000);
}
function reset() {
    clearInterval(timerInterval);
    timerInterval = null;
    time = 1500;
    update();
}
function update() {
    let m = Math.floor(time / 60);
    let s = time % 60;
    let m1 = Math.floor(m / 10);
    let m2 = m % 10;
    let s1 = Math.floor(s / 10);
    let s2 = s % 10;
    setNum("min-tens", m1);
    setNum("min-ones", m2);
    setNum("sec-tens", s1);
    setNum("sec-ones", s2);
}
function setNum(id, val) {
    let el = document.getElementById(id);
    if(el.innerText != val) {
        el.innerText = val;
        el.classList.add("pop");
        setTimeout(function(){
            el.classList.remove("pop");
        }, 300);
    }
}
update();
function add() {
    let val = document.getElementById("inp").value;
    if(val == "") return;

    let list = document.getElementById("list");
    let item = document.createElement("li");
    item.innerHTML = "<span>" + val + "</span> <button onclick='del(this)'>x</button>";
    item.onclick = function() {
        this.classList.toggle("done");
        save();
    }
    list.appendChild(item);
    document.getElementById("inp").value = "";
    save();
}
function del(btn) {
    event.stopPropagation();
    btn.parentElement.remove();
    save();
}
function save() {
    let n = document.getElementById("notes").value;
    let t = document.getElementById("list").innerHTML;

    localStorage.setItem("notes", n);
    localStorage.setItem("todos", t);
}
window.onload = function() {
    if(localStorage.getItem("notes")) {
        document.getElementById("notes").value = localStorage.getItem("notes");
    }
    if(localStorage.getItem("todos")) {
        document.getElementById("list").innerHTML = localStorage.getItem("todos");
    }
    document.getElementById("notes").addEventListener("input", save);
}

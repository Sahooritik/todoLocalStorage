let inputBar = document.getElementById("inputBar");
let textBar = document.getElementById("textBar");
let addBtn = document.getElementById("add");

let rightDiv = document.getElementById("right");

// localStorage.setItem("todos", JSON.stringify([]))

let localjson = localStorage.getItem("todos");
let arr = JSON.parse(localjson);
if (arr) {
  for (let t of arr) {
    let card = document.createElement("div");
    let delBtn = document.createElement("button");
    let textWrap = document.createElement("div");
    let title = document.createElement("h2");
    let desc = document.createElement("p");

    card.setAttribute("class", "card");
    delBtn.setAttribute("class", "delBtn");
    textWrap.setAttribute("class", "tw");
    title.setAttribute("class", "title");
    desc.setAttribute("class", "desc");

    title.innerText = t.title;
    desc.innerText = t.desc;

    textWrap.append(title);
    textWrap.append(desc);

    card.append(textWrap);

    delBtn.innerText = "🗑️";

    card.append(delBtn);

    rightDiv.append(card);

   delBtn.addEventListener("click", () => {
    deleteBtn(t.id)
    card.remove();
  });
  }
}


let count = arr.length>=0 ? arr.length : 0;

addBtn.addEventListener("click", (e) => {
  if (inputBar.value == "" || textBar.value == "") {
    alert("Inputs cannot be empty");
    return;
  }

  let card = document.createElement("div");
  let delBtn = document.createElement("button");
  let textWrap = document.createElement("div");
  let title = document.createElement("h2");
  let desc = document.createElement("p");

  let arrStr = localStorage.getItem("todos");
  let arr = JSON.parse(arrStr);
  let obj = {
    id: "card" + ++count,
    title: inputBar.value,
    desc: textBar.value,
  };

  arr.push(obj);

  localStorage.setItem("todos", JSON.stringify(arr));

  card.setAttribute("class", "card");
  delBtn.setAttribute("class", "delBtn");
  textWrap.setAttribute("class", "tw");
  title.setAttribute("class", "title");
  desc.setAttribute("class", "desc");

  title.innerText = inputBar.value;
  desc.innerText = textBar.value;

  textWrap.append(title);
  textWrap.append(desc);

  card.append(textWrap);

  delBtn.innerText = "🗑️";

  card.append(delBtn);

  rightDiv.append(card);

  delBtn.addEventListener("click", () => {
    deleteBtn(obj.id)
    card.remove();
  });

  inputBar.value = "";
  textBar.value = "";
});



function deleteBtn(str){


    let arr = JSON.parse(localStorage.getItem("todos"))
    let temp = []

    for(let t of arr){
        if(t.id!=str){
            temp.push(t)
        }
    }

    localStorage.setItem("todos", JSON.stringify(temp))
}
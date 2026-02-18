const btn = document.querySelector("button");

let count = 1;

btn.addEventListener("click", () =>{
  const box = document.createElement("div");
  box.innerText = "box-" + count++
  document.body.append(box);
  box.classList.add("box");
});
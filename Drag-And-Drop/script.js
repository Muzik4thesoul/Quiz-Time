const cards = document.querySelectorAll(".card");
const lists = document.querySelectorAll(".list");

for (const card of cards) {
  card.addEventListener("dragstart", dragStart);
  card.addEventListener("dragend", dragEnd);
}

for (const list of lists) {
  list.addEventListener("dragover", dragOver);
  list.addEventListener("dragenter", dragEnter);
  list.addEventListener("dragleave", dragLeave);
  list.addEventListener("drop", dragDrop);
}

function dragStart(e) {
  // This allows the drop location to which element is being moved when you release it.
  e.dataTransfer.setData("text/plain", this.id);
}

function dragEnd() {
  console.log("Drag End");
}

function dragOver(e) {
  // This line is important because by default, browsers don't allow you to drop elements onto other elements.
  e.preventDefault();
}

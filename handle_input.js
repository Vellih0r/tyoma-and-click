const slotWidth  = 100;
const slotHeight = 40;
const itemW = 40;
const itemH = 40;

let slot = 0;

function loot(item) {
  let slots = $(".inventorySlot");

  // limit space
  if (slot >= slots.length) {
    alert("No space in inventory left!!!");
    return;
  }

  // calc next pos
  let current = slots.eq(slot);
  let pos = current.position();
  console.log(pos)
  item.css({
    top: pos.top + slotHeight/2,
    left: pos.left + slotWidth/2,
    width: itemW,
    height: itemH,
  })

  // add
  $("#inventory").append(item);

  slot++;
}


$("#key").click(function() {
  console.log("Got key!");
  loot($(this));
});


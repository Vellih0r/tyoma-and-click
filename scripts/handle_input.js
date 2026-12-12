let interactive_items = ["key"];

const slotWidth  = 100;
const slotHeight = 40;
const itemW = 40;
const itemH = 40;

const inventoryItemPostfix = "_inv";

let slot = 0;

// loot item to inventory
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
  // change id
  let old_id = item.attr("id");
  item.attr("id", old_id + inventoryItemPostfix);

  slot++;
}

// loot and use item events
for (const item of interactive_items) {
    $(`#${item}`).click(function() {
        console.log(`Looting ${item}!`);
        loot($(this));
    });
}

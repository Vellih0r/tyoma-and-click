const GameState = {
  PLAYING: 0,
  PAUSE: 1,
  CUTSCENE: 2
};


function drawUI() {
  const leftPos = "left: 50px; top: 35%;"
  const rightPos = "right: 50px; top: 35%;"

  let leftArr   = $("<img>").attr("src", "assets/left_arr.png");
  leftArr       = leftArr.attr("style", leftPos);
  leftArr       = leftArr.attr("id", "leftArr");
  let rightArr  = $("<img>").attr("src", "assets/right_arr.png");
  rightArr      = rightArr.attr("style", rightPos);
  rightArr      = rightArr.attr("id", "rightArr");

  let uiLayerWidth = $("#ui-layer").width();
  let uiLayerHeight = $("#ui-layer").height();
  let inventoryImgWidth = $("#inventoryImg").width();
  let widthDiff = uiLayerWidth - inventoryImgWidth;
  let fromBottom = uiLayerHeight/10;
  $("#inventoryImg").css({
    left: widthDiff/2,
    bottom: fromBottom,
  });

  let iHLs = $(".inventorySlot")
  let hlWidht = iHLs.first().width()
  let pos = widthDiff/2 * 1.13;
  iHLs.each(function() {
    $(this).css({
      left: pos + "px",
      bottom: fromBottom+75 + "px",
    });
    pos += hlWidht*1.3;
  })

  $("#ui-layer").append(leftArr);
  $("#ui-layer").append(rightArr);

  console.log("Put UI on screen");
}

function draw(state) {
  switch (state) {
    case GameState.PLAYING:
      drawUI();
      break;
    case GameState.PAUSE:
      throw new Erorr("Pause not implemented");
      break;
    case GameState.CUTSCENE:
      throw new Erorr("Cutscene not implemented");
      break;
    default:
      console.log("Unknown game state");
  }
}

function main() {
  console.log("Game started");

  let state = GameState.PLAYING;
  console.log("State: " + state);

  draw(state);
}

main();

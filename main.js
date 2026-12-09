const GameState = {
    PLAYING: 0,
    PAUSE: 1,
    CUTSCENE: 2
};


function drawUI() {
    const leftPos = "left: 50px; top: 35%;"
    const rightPos = "right: 50px; top: 35%;"
    

    let leftArr   = $("<img>").attr("src", "assets/arrow_left.png");
    leftArr   = leftArr.attr("style", leftPos);
    let rightArr  = $("<img>").attr("src", "assets/arrow_right.png");
    rightArr   = rightArr.attr("style", rightPos);
    let inventory = $("<img>").attr("src", "assets/ui.png");
    inventory   = inventory.attr("style", "position: absolute; bottom: 5%; left: 20%");


    $("#ui-layer").append(leftArr);
    $("#ui-layer").append(rightArr);
    $("#ui-layer").append(inventory);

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

function handleInput() {
    $("#key").click(function() {
        console.log("Got key!");
        $(this).remove();
    });
}

function main() {
    console.log("Game started");

    let state = GameState.PLAYING;
    console.log("State: " + state);

    draw(state);
    handleInput();
}

main();

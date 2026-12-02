/*
A grid structure that can be moved cheaply in any direction.
Shape enums to 
The values in the grid must be changed between themselves.
A way to remove values and be replaced ones from top in a way that everything above them moves down as well.
A patterns of removed values
A score system.
Hint system that checks if any value can be moved to trigger the removal of values.
Special powers.


initGrid function 
    GET GridSize
        Create a empty array.
        Create an array with no 3 same shapes in a row.
        Push it to an Empty array.
        Create more of them in a way that no more than 2 same shapes can be in the same index in row
    RETURN 2D array 

adjustGrid function
    GET target1, target2
        SWITCH target1 and target2
    RETURN Updated Grid

checkForThree function
    GET Grid
    LOOP and Check if a color repeats 3 or more times in a row in each direction
    IF three match PUSH to matchArray and keep pushing every next
    RETURN [...]


score function 
    Add the number of elements in matchArray to score.


fillBoard funtion
    GET matchArray.
    LOOP matchArray and from each element should be traveled upward and move the next to the current.
    IF index === 0 generate random color
    checkForThree again and add score if necessary.


initialCheck function
    GET Grid
    LOOP and Check if a color repeats 3 or more times in a row in each direction
    if they do match take the middle one and change the color to different one.
    RETURN 


MoveElements function
    GET grid item old location and move to new location
*/
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
let grid = [];
let gridSize = 6;
let selectedElement = [];
let matchArray = [];
let fillArray = [];
let moveArray = [];
let elementWidth = 50;
let padding = 10;
let outerPadding = 65;
let gameObjSize = padding + elementWidth;
let gameInit = false;
let score = document.getElementById("score");
let validCheck = true;
let scoreCount = 0;
let dy = 7;
let moveIndex = 0;
canvas.width = gridSize * (elementWidth + padding) + outerPadding * 2;
canvas.height = gridSize * (elementWidth + padding) + outerPadding * 2;




const gameElements = {
    1: "lightgreen",
    2: "skyblue",
    3: "pink",
    4: "yellow",
    5: "violet"
}



function randomC() {
    return gameElements[Math.floor(Math.random() * Object.keys(gameElements).length) + 1];
}

function initGrid(size) {
    for (let i = 0; i < size; i++) {
        grid.push([])
        for (let j = 0; j < size; j++) {
            grid[i].push({
                id: `${i}${j}`,
                x: outerPadding + padding / 2 + (gameObjSize * i),
                y: outerPadding + padding / 2 + ( gameObjSize * j),
                color: randomC(),
                removed: false,
                toggled: false
            })
            ctx.fillStyle = grid[i][j].color;
            ctx.fillRect(grid[i][j].x, grid[i][j].y, elementWidth, elementWidth);
        }
    }
    return grid;
}

function isColliding(a, b) {
    return (
    a.x < b.offsetX &&
    a.x + elementWidth > b.offsetX &&
    a.y < b.offsetY &&
    a.y + elementWidth > b.offsetY
    )
}

function checkCollision() {
    
}

function toggleSelected(x, y, width, height, rectColor, boolean) {
    if (boolean) {
        ctx.strokeStyle = "black";
        ctx.lineWidth = 3;
        ctx.strokeRect(x, y, width, height);
    } 
    else {
        ctx.clearRect(x - 2, y - 2, elementWidth + 4, elementWidth + 4);
        ctx.fillStyle = rectColor;
        ctx.fillRect(x, y, elementWidth, elementWidth);
    }
}

/* let x = 50;
let y = 100;
let dx = 5;

let speed = 0.05; */


/* const objects = [
  { x: 0, y: 50, speed: 2, color: "red" },
  { x: 0, y: 100, speed: 4, color: "blue" },
  { x: 0, y: 150, speed: 1, color: "green" }
];
    let index = 0;

 function animate() {
    let object = objects[index];
  
    // Update position
    ctx.clearRect(object.x, object.y, 30, 30);
    object.x = Math.min(canvas.width - 70, object.x + object.speed);

    // Draw object
    ctx.fillStyle = object.color;
    ctx.fillRect(object.x, object.y, 30, 30);
    if(object.x === canvas.width - 70)
         {
            index += 1;
         }
    
  ;

  requestAnimationFrame(animate);
}

animate(); */


/* function moveElement() {
        //console.log("########got to moveElement!########")

        if (moveArray.length > 0){
            //console.log("------------moveArray:", moveArray.slice())
            console.log("got here1")
            
            let from = moveArray[moveIndex][0];
            let to = moveArray[moveIndex][1];
            console.log("element: ", from.id, to.id, from.y, to.y)
            //console.log(from, to)
            if(from.y < to.y){
                //console.log(moveArray)
                console.log(from.id, from.y)
                ctx.clearRect(from.x, from.y, elementWidth + 4, elementWidth + 4);
                from.y = Math.min(to.y, from.y + dy);
                ctx.fillStyle = to.color;
                ctx.fillRect(from.x, from.y, elementWidth, elementWidth);

                //ctx.fillRect(x, y, elementWidth, elementWidth);
            }
            
            if (from.y >= to.y) {
                console.log(from.id, from.y, to.y)
                console.log("moveArray length: ",moveArray.length)
                console.log("From and To Match!!!!!!!!!!!!!!!!!!!!!!!!!!!")
                reRender(from.x, from.y, elementWidth, elementWidth, to.color)
                const removed = moveArray.shift();
                console.log("moveArray length: ",moveArray.length)
                console.log("removed element: ", removed)

            }
        }
            
        
    requestAnimationFrame(moveElement);
        
} */

    function moveElement() {
        //console.log("########got to moveElement!########")
        moveArray.forEach((el) => {
            
            ctx.clearRect(el[0].x, el[0].y, elementWidth, elementWidth)
            if(el[0].y < el[1].y) {
                el[0].y = Math.min(el[1].y, el[0].y + dy);
            }
            ctx.fillStyle = el[1].color;
            ctx.fillRect(el[0].x, el[0].y, elementWidth, elementWidth)
            
           
        })
        if (moveArray.length > 0) {
            console.log(moveArray.slice())
            if (moveArray[0][0].y >= moveArray[0][1].y) {
                const removed = moveArray.shift();
                console.log("removed id: ", removed)
            } 
        }
            
        
    requestAnimationFrame(moveElement);
        
}
moveElement()

 function reRender(x, y, width, height, rectColor) {
        ctx.clearRect(x - 2, y - 2, width + 4, height + 4);
        ctx.beginPath();
        ctx.fillStyle = rectColor;
        ctx.fillRect(x, y, elementWidth, elementWidth);
        ctx.closePath();
    
} 

function removeElements(x, y, size) {
    ctx.clearRect(x - 2, y - 2, size + 4, size + 4);
}

canvas.addEventListener("click", (e) => {
                        console.log("moveArray: ", moveArray)

    const {offsetX: x, offsetY: y} = e;
    //console.log(`OffsetX: ${x}, OffsetY: ${y}`)
    grid.forEach((vLine, lineIndex) => {
        vLine.forEach((block, bIndex) => {
            //console.log(isColliding(block, e) && console.log(`Found a match!  -  BlockX: ${block.x}, BlockY: ${block.y}, Color: ${block.color}, ID: ${block.id}`));
            if(isColliding(block, e)) {
                selectedElement.push(block);
                console.log(block.id, block.color, block.removed)
                block.toggled = !block.toggled;
                toggleSelected(block.x, block.y, 50, 50,block.color , block.toggled)
                //console.log(block.id)
                if (selectedElement.length === 2) {
                    swapTargets(selectedElement[0], selectedElement[1]);
                    
                    do {
                        validCheck = true
                        checkMatch();
                        orderArray(matchArray)
                        //console.log(matchArray);
                        fillBoard(); 

                         
                        checkMatch();

                        //removeElements(matchArray);

                    } while (!validCheck)
                    console.log(grid)
                    
                    setRemovedFalse();
                    matchArray = [];
                    fillArray = [];
                    selectedElement = [];
                }
                if (!block.toggled) {
                    selectedElement.pop()
                    //block.toggled = !block.toggled;
                }

                console.log(block.toggled)
                //vLine.splice(bIndex, 1);
                
                
                
                //ctx.clearRect(block.x, block.y, 50, 50);

            }
        })
        
    })
})

function swapTargets(target1, target2) {
    let target1Color = selectedElement[0].color;
    let target2Color = selectedElement[1].color;

    if (Number(target1.id) === Number(target2.id) + 1 ||
        Number(target1.id) === Number(target2.id) - 1 ||
        Number(target1.id) === Number(target2.id) + 10 ||
        Number(target1.id) === Number(target2.id) - 10 
    ) {
        console.log("Swap possible")
        grid.forEach((vLine, lineIndex) => {
            vLine.forEach((block, bIndex) => {
                if(block.id === selectedElement[0].id) {
                    block.toggled = false;
                    //console.log("first block: " , block.color);
                    //console.log("first selection: " , selectedElement[0].color);
                    
                    block.color = target2Color;
                    //console.log("first block: " , block.color);

                    //console.log(`Grid Color: ${block.color}, SelectedElementColor1: ${selectedElement[1].color}`)
                }
                if(block.id === selectedElement[1].id) {
                    block.toggled = false;
                    //console.log("second block: " , block.color)
                    //console.log("second selection: " , selectedElement[1].color)

                    block.color = target1Color;
                    //console.log("second block: " , block.color)
                    //console.log(`Grid Color: ${block.color}, SelectedElementColor2: ${selectedElement[0].color}`)

                } 
            })
        });
        reRender(selectedElement[0].x, selectedElement[0].y, 50, 50, target2Color, true)
        reRender(selectedElement[1].x, selectedElement[1].y, 50, 50, target1Color, true)

    } else {
        grid.forEach((vLine, lineIndex) => {
            vLine.forEach((block, bIndex) => {
                if(block.id === selectedElement[0].id) {
                    block.toggled = false;
                }
                if(block.id === selectedElement[1].id) {
                    block.toggled = false;
                }
            })
        });
        reRender(selectedElement[0].x, selectedElement[0].y, 50, 50, target1Color, true)
        reRender(selectedElement[1].x, selectedElement[1].y, 50, 50, target2Color, true)
        selectedElement = [];
        console.log("not valid selection")
    } 
}

function initialCheck() {
    let vertical = 0;
    let horizontal = gridSize;
    let prev = null;
    let curr = null;
    let next = null;

    grid.forEach((vLine, lineIndex) => {
            vLine.forEach((block) => {

                    //+horizontalCheck
                    for (let i = 0; i < vLine.length; i++) {
                        if (block.id === `${i}${i}`) {
                            //block.toggled = !block.toggled;
                            //toggleSelected(block.x, block.y, 50, 50, block.color, block.toggled)
                            //console.log(grid[i][i])

                            for (let j = i; j < horizontal - 1; j++) {
                                prev = grid[j - 1]  ? grid[j - 1][i].color : null;
                                curr = grid[j][i].color;
                                next = grid[j + 1] ? grid[j + 1][i].color : null;
                                /*console.log(grid[j - 1] ? grid[j - 1][i]?.id : null)
                                console.log(grid[j - 1] ? grid[j - 1][i]?.color : null)

                                console.log(grid[j][i].id)
                                console.log(grid[j][i].color)

                                console.log(grid[j + 1] ? grid[j + 1][i]?.id : null)
                                console.log(grid[j + 1] ? grid[j + 1][i]?.color : null)
*/
                                if(prev === curr &&
                                    next === curr) {
                                        validCheck = false;
                                       // console.log(prev, curr, next)
                                        let newColor = randomC();
                                        while (curr === newColor) {
                                            newColor = randomC();
                                        }
                                        //console.log(`Old: ${grid[j][i].color}, New: ${newColor}`)
                                        grid[j][i].color = newColor;
                                        curr = newColor;
                                        reRender(grid[j][i].x, grid[j][i].y, 50, 50, newColor, true)
                                        
                                    }
                            }

                            
                        }
                        
                    }

                    //-horizontalCheck

                    for (let i = 0; i < vLine.length; i++) {
                        if (block.id === `${i}${i}`) {
                            for (let j = i; j > 0; j--) {
                                prev = grid[j + 1]  ? grid[j + 1][i].color : null;
                                curr = grid[j][i].color;
                                next = grid[j - 1] ? grid[j - 1][i].color : null;
                            
                                if(prev === curr &&
                                    next === curr) {
                                        validCheck = false;
                                        let newColor = randomC();
                                        while (curr === newColor) {
                                            newColor = randomC();
                                        }
                                        grid[j][i].color = newColor;
                                        curr = newColor;
                                        reRender(grid[j][i].x, grid[j][i].y, 50, 50, newColor, true)
                                    }
                        }
                    }
                    }

                    //+vertical check
                    for (let i = 0; i < vLine.length; i++) {
                        if (block.id === `${i}${i}`) {
                            for (let j = i; j < horizontal; j++) {
                                prev = grid[i]  ? grid[i][j - 1]?.color : null;
                                curr = grid[i][j].color;
                                next = grid[i] ? grid[i][j + 1]?.color : null;
                                
                                if(prev === curr &&
                                    next === curr) {
                                        validCheck = false;
                                        let newColor = randomC();
                                        while (curr === newColor) {
                                            newColor = randomC();
                                        }
                                        grid[i][j].color = newColor;
                                        curr = newColor;
                                        reRender(grid[i][j].x, grid[i][j].y, 50, 50, newColor, true)
                                    }
                        }
                    }
                    }
                    //-vertical check
                    for (let i = 0; i < vLine.length; i++) {
                        if (block.id === `${i}${i}`) {
                            for (let j = i; j > 0; j--) {
                                prev = grid[i]  ? grid[i][j + 1]?.color : null;
                                curr = grid[i][j].color;
                                next = grid[i] ? grid[i][j - 1]?.color : null;

                                if(prev === curr &&
                                    next === curr) {
                                        validCheck = false;
                                        //console.log(prev, curr, next)
                                        let newColor = randomC();
                                        while (curr === newColor) {
                                            newColor = randomC();
                                        }
                                        grid[i][j].color = newColor;
                                        curr = newColor;
                                        reRender(grid[i][j].x, grid[i][j].y, 50, 50, newColor, true)
                                    }
                        }
                    }
                    }
            })
        });
}


function checkMatch() {
    let horizontal = gridSize;
    let prev = null;
    let curr = null;
    let next = null;
    grid.forEach((vLine, lineIndex) => {
            vLine.forEach((block) => {

                    //+horizontalCheck
                    for (let i = 0; i < vLine.length; i++) {
                        if (block.id === `${i}${i}`) {
                            for (let j = i; j < horizontal - 1; j++) {
                                prev = grid[j - 1] ? grid[j - 1][i] : null;
                                curr = grid[j][i];
                                next = grid[j + 1] ? grid[j + 1][i] : null;
                                if(prev?.color === curr?.color &&
                                    next?.color === curr?.color) {
                                    //console.log(prev, curr, next)
                                    if (!matchArray.some(el => el.id === prev.id)) {
                                        validCheck = false;
                                        grid[j - 1][i].removed = true;
                                        removeElements(prev.x, prev.y, elementWidth)
                                        matchArray.push(prev)
                                    }
                                    if (!matchArray.some(el => el.id === curr.id)) {
                                        validCheck = false;
                                        grid[j][i].removed = true;
                                        removeElements(curr.x, curr.y, elementWidth)
                                        matchArray.push(curr)
                                    }
                                    if (!matchArray.some(el => el.id === next.id)) {
                                        validCheck = false;
                                        grid[j + 1][i].removed = true;
                                        removeElements(next.x, next.y, elementWidth)
                                        matchArray.push(next)
                                    }
                                        //reRender(grid[j][i].x, grid[j][i].y, 50, 50, newColor, true)
                                    }
                            }
                        }
                    }

                    //-horizontalCheck

                    for (let i = 0; i < vLine.length; i++) {
                        if (block.id === `${i}${i}`) {
                            for (let j = i; j > 0; j--) {
                                prev = grid[j + 1]  ? grid[j + 1][i] : null;
                                curr = grid[j][i];
                                next = grid[j - 1]  ? grid[j - 1][i]: null;
                            
                                if(prev?.color === curr?.color &&
                                    next?.color === curr?.color) {
                                    if (!matchArray.some(el => el.id === prev.id)) {
                                        validCheck = false;
                                        grid[j + 1][i].removed = true;
                                        removeElements(prev.x, prev.y, elementWidth)
                                        matchArray.push(prev)
                                    }
                                    if (!matchArray.some(el => el.id === curr.id)) {
                                        validCheck = false;
                                        grid[j][i].removed = true;
                                        removeElements(curr.x, curr.y, elementWidth)
                                        matchArray.push(curr)
                                    }
                                    if (!matchArray.some(el => el.id === next.id)) {
                                        validCheck = false;
                                        grid[j - 1][i].removed = true;
                                        removeElements(next.x, next.y, elementWidth)
                                        matchArray.push(next)
                                    }
                                        //reRender(grid[j][i].x, grid[j][i].y, 50, 50, newColor, true)
                                    }
                        }
                    }
                    }

                    //+vertical check
                    for (let i = 0; i < vLine.length; i++) {
                        if (block.id === `${i}${i}`) {
                            for (let j = i; j < horizontal; j++) {
                                prev = grid[i] ? grid[i][j - 1] : null;
                                curr = grid[i][j];
                                next = grid[i] ? grid[i][j + 1]: null;
                                
                                if(prev?.color === curr?.color &&
                                    next?.color === curr?.color) {
                                    if (!matchArray.some(el => el.id === prev.id)) {
                                        validCheck = false;
                                        grid[i][j - 1].removed = true;
                                        removeElements(prev.x, prev.y, elementWidth)
                                        matchArray.push(prev)
                                    }
                                    if (!matchArray.some(el => el.id === curr.id)) {
                                        validCheck = false;
                                        grid[i][j].removed = true;
                                        removeElements(curr.x, curr.y, elementWidth)
                                        matchArray.push(curr)
                                    }
                                    if (!matchArray.some(el => el.id === next.id)) {
                                        validCheck = false;
                                        grid[i][j + 1].removed = true;
                                        removeElements(next.x, next.y, elementWidth)
                                        matchArray.push(next)
                                    }
                                        //reRender(grid[i][j].x, grid[i][j].y, 50, 50, newColor, true)
                                    }
                        }
                    }
                    }
                    //-vertical check
                    for (let i = 0; i < vLine.length; i++) {
                        if (block.id === `${i}${i}`) {
                            for (let j = i; j > 0; j--) {
                                prev = grid[i] ? grid[i][j + 1] : null;
                                curr = grid[i][j];
                                next = grid[i] ? grid[i][j - 1]: null;

                                if(prev?.color === curr?.color &&
                                    next?.color === curr?.color) {
                                    if (!matchArray.some(el => el.id === prev.id)) {
                                        validCheck = false;
                                        grid[i][j + 1].removed = true;
                                        removeElements(prev.x, prev.y, elementWidth)
                                        matchArray.push(prev)
                                    }
                                    if (!matchArray.some(el => el.id === curr.id)) {
                                        validCheck = false;
                                        grid[i][j].removed = true;
                                        removeElements(curr.x, curr.y, elementWidth)
                                        matchArray.push(curr)
                                    }
                                    if (!matchArray.some(el => el.id === next.id)) {
                                        validCheck = false;
                                        grid[i][j - 1].removed = true;
                                        removeElements(next.x, next.y, elementWidth)
                                        matchArray.push(next)
                                    }
                                        //reRender(grid[i][j].x, grid[i][j].y, 50, 50, newColor, true)
                                    }
                        }
                    }
                    }
            })
        });
        if (validCheck) {
            console.log("ALL CLEAR, DID NOT FIND ANY MATCH 3")
        }
}

function calcScore() {
    matchArray.forEach((el) => {
        scoreCount++;
    })
    score.textContent = scoreCount;
}

function orderArray(array) {
    array.sort((a, b) => Number(b.id) - Number(a.id));
}

function removeElement(x, y) {
        ctx.clearRect(x - 2, y - 2, elementWidth + 4, elementWidth + 4);
}

function fillBoard() {
    let curr = null;
    let next = null;
    let offsetMultiply = 0;
    let columnCheck = [];
    
    console.log("matchArray: ", structuredClone(matchArray.slice()));
    matchArray.forEach((el) => {
        let column = el.id.slice(0, 1);
        let index = el.id.slice(1)
        //console.log(column)
        //console.log("this is index: ",index, "typeof index is: ", typeof index)
        columnCheck.push(structuredClone(column));

        for (let i = index; i >= 0 ; i--) {

            //console.log("loop i in matchArray: ", i, "block id is: ", grid[column][i].id)

            //console.log("Removed color:" ,grid[column][index].color)
            //console.log(grid[column][i].id, " is removed: ", grid[column][i].removed )
            //console.log("----Current id: ", grid[column][i].id, " ----------")
           //debugger;
            if (grid[column][i].removed === false) {
                grid[column][i].removed = true;
                fillArray.push(grid[column][i])
                console.log("Top color: ", grid[column][i].color, "Moved to: ", grid[column][index].id)
                grid[column][index].color = grid[column][i].color;
                grid[column][index].removed = false;
                moveArray.push([structuredClone(grid[column][i]), structuredClone(grid[column][index])]);
                console.log("Pushed To moveArray: ", grid[column][i].y, grid[column][index].y)

                //reRender(grid[column][i].x, grid[column][i].y, 50, 50, grid[column][i].color);
                //reRender(grid[column][index].x, grid[column][index].y, 50, 50, grid[column][i].color);
                removeElement(grid[column][i].x, grid[column][i].y)
                removeElement(grid[column][index].x, grid[column][index].y) //removes match3 elements

                //console.log("New color: ", grid[column][index].color)
                break;
            }
            if(i === 0 || index === "0") {
                
                console.log("offsetMultiply: ", offsetMultiply," column/every: ", column, columnCheck.every((el) => el === column))
                if (columnCheck.length === 1 ) {
                    //offsetMultiply--;
                }
                else if(columnCheck.length > 1 && columnCheck.every((el) => el == column)) {
                    offsetMultiply++;
                } else if(!columnCheck.every((el) => el == column)){
                    offsetMultiply = 0;
                    columnCheck = [];
                }
                let newColor = randomC();
                console.log("generated", newColor, " color to: ", grid[column][index].id )
                grid[column][index].color = newColor;
                grid[column][index].removed = false;
                //grid[column][i].removed = false;
                const offsetEl = structuredClone(grid[column][i]);
                offsetEl.y = -70 - (offsetMultiply * 70);//Controls the top line match
                console.log(offsetEl.id, " is offset by: ", offsetEl.y, "first")

                moveArray.push([offsetEl, structuredClone(grid[column][index])]);
                console.log("Pushed To moveArray: ", offsetEl.y, grid[column][index].y)
                removeElement(grid[column][index].x, grid[column][index].y) //removes top row when match3
                
                //reRender(grid[column][index].x, grid[column][index].y, 50, 50, newColor);
            }
            
            
        }
        
        console.log(grid)
    })
    calcScore();
    matchArray = [];
    //orderArray(fillArray);
    console.log("fillArray: ", fillArray)
        fillArray.forEach((el) => {

            let column = Number(el.id.slice(0, 1));
            let index = Number(el.id.slice(1));
            columnCheck.push(column);

            //grid[column][index].removed = false;
            for (let i = index; i >= 0 ; i--) {
            //console.log("Removed color:" ,grid[column][index].color)
            //console.log(grid[column][i].id, " is removed: ", grid[column][i].removed )
            console.log("----Current id: ", grid[column][i].id, " ----------")
            curr = grid[column][i];
            next = grid[column][i - 1] ? grid[column][i - 1] : null;

            //debugger;
            if(i === 0 || index === 0 || next === null) {
                
                if (columnCheck.length > 1 && columnCheck.every((el) => el == column)) {
                    offsetMultiply++;
                    
                } else {
                    offsetMultiply = 0;
                    columnCheck = [];
                }
                let newColor = randomC();
                console.log("generated", newColor, " color to: ", curr.id )
                grid[column][i].color = newColor;
                grid[column][i].removed = false;
                const offsetEl = structuredClone(grid[column][i]);
                offsetEl.y = -70 - (offsetMultiply * 70);
                console.log("offsetMultiply: ", offsetMultiply)
                console.log(offsetEl.id, " is offset by: ", offsetEl.y, "second")
                //grid[column][i].removed = false;
                console.log("Pushed To moveArray: ",offsetEl.y , grid[column][i].y)
                moveArray.push([offsetEl, structuredClone(grid[column][0])]);
                
                //reRender(curr.x, curr.y, 50, 50, newColor);
                //removeElement(curr.x, curr.y)
                
                break;
            }

            if (next) {
                grid[column][i].removed = true;
                console.log("Top color: ", next.color, "Moved to: ", curr.id)
                grid[column][i].color = next.color;
                grid[column][i].removed = false;
                moveArray.push([structuredClone(next), structuredClone(grid[column][i])]);
                console.log("Pushed To moveArray: ", next.y, grid[column][index].y)

                //reRender(grid[column][i].x, grid[column][i].y, 50, 50, next.color);
                //removeElement(grid[column][i].x, grid[column][i].y)
                
                //console.log("New color: ", grid[column][index].color)
            }
        }

        })
        fillArray = [];
}

function removeElements(array) {
    if(matchArray.length > 0) {
    for (let i = 0; i < grid.length; i++) {
        for (let j = 0; j < grid.length; j++) {
            for (let k = 0; k <= array?.length - 1; k++) {
                if (grid[j][i].id === array[k]?.id) {
                    //console.log("grid id: ", grid[j][i].id, "array id: ", array[k]?.id)
                    //toggleSelected(grid[j][i].x, grid[j][i].y, 50, 50, "black", true)
                    console.log("---------got to removeElements--------")
                    //array?.splice(k, 1);
                    //grid[j][i].removed = false;
                    //reRender(grid[j][i].x, grid[j][i].y, 50, 50, "rgba(0, 0, 0, 0.0)", true)

                }
            }
        }
        
    }
    }
    console.log("array length: ",array.length)
    
}

function setRemovedFalse() {
    grid.forEach((line) => {
        line.forEach(el => el.removed = false)
    })
    
}

function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    initGrid(gridSize)
    do {
        validCheck = true;
        initialCheck()
        
    } while (!validCheck)
    
    
    
    
}
/* if(moveArray.length > 0) {
        moveElement();
                    }  */
gameLoop();



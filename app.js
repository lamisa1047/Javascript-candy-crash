document.addEventListener('DOMContentLoaded', () => {

    const grid = document.querySelector('.grid')
    const width = 8 //why no unit
    const squares = []

    const candyColors = [
        'red',
        'yellow',
        'orange',
        'purple',
        'green',
        'blue'
    ]

    //create board
    function createBoard(){
        for(let i=0; i< width*width; i++){
            const square = document.createElement('div')
            square.setAttribute('draggable', true)
            square.setAttribute('id', i)
            let randomColor = Math.floor(Math.random()*candyColors.length)
            square.style.backgroundColor = candyColors[randomColor]
            grid.appendChild(square)
            squares.push(square)
        }
    }
    createBoard() 

    let colorBegingReplaced
    let colorBegingDragged
    let squareIdBeingDragged
    let squareIdBeingReplaced

    squares.forEach(square => square.addEventListener('dragstart', dragStart))
    squares.forEach(square => square.addEventListener('dragend', dragEnd))
    squares.forEach(square => square.addEventListener('dragover', dragOver))
    squares.forEach(square => square.addEventListener('dragenter', dragEnter))
    squares.forEach(square => square.addEventListener('dragleave', dragLeave))
    squares.forEach(square => square.addEventListener('drop', dragDrop))



    function dragStart(params) {

        colorBegingDragged = this.style.backgroundColor
        squareIdBeingDragged = parseInt(this.id)
        
    }
    
    function dragOver(e) {
        e.preventDefault()
        
    }
    function dragEnter(params) {
        
    }
    function dragLeave(params) {
        
    }
    function dragDrop(params) {
      
        colorBegingReplaced = this.style.backgroundColor
        squareIdBeingReplaced = parseInt(this.id)
        this.style.backgroundColor = colorBegingDragged
        squares[squareIdBeingDragged].style.backgroundColor = colorBegingReplaced
    }
    function dragEnd(params) {
        
    }














});
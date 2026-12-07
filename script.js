//complete this code
class Rectangle {
	constructor(width,height){
      this.width=width;
	  this.height=height;
	}
	getWidth(){
		return width;
	}
	getHeight(){
		return height;
	}
	getArea(){
		return width*height;
	}
}

class Square extends square {
	constructor(){
		super();
	}
	getArea(){
		return width*height;
	}
	getPerimeter(){
		return 4*width;
	}
}

// Do not change the code below this line
window.Rectangle = Rectangle;
window.Square = Square;

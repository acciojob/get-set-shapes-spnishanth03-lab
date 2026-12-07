//complete this code
class Rectangle {
	constructor(width,height){
      this.width=width;
	  this.height=height;
	}
	getWidth(){
		return this.width;
	}
	getHeight(){
		return this.height;
	}
	getArea(){
		return this.width*this.height;
	}
}

class Square extends square {
	constructor(side){
		this.height=side;
		this.width=side;
	}
	getArea(){
		return this.width**2 ;
	}
	getPerimeter(){
		return this.width*4;
	}
}

// Do not change the code below this line
window.Rectangle = Rectangle;
window.Square = Square;

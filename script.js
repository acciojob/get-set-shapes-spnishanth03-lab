//complete this code
class Rectangle {
	constructor(width,height){
      this.width=width;
	  this.height=height;
	}
	Width(){
		return this.width;
	}
	Height(){
		return this.height;
	}
	getArea(){
		return this.width*this.height;
	}
}

class Square extends Rectangle {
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

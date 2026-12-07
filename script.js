//complete this code
class Rectangle {
	constructor(widt,heigh){
      this.widt=widt;
	  this.heigh=heigh;
	}
	Width(){
		return this.widt;
	}
	Height(){
		return this.heigh;
	}
	getArea(){
		return this.widt*this.heigh;
	}
}

class Square extends Rectangle {
	constructor(side){
		this.heigh=side;
		this.widt=side;
	}
	getArea(){
		return this.widt**2 ;
	}
	getPerimeter(){
		return this.widt*4;
	}
}

// Do not change the code below this line
window.Rectangle = Rectangle;
window.Square = Square;

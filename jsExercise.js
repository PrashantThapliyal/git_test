function Book(title, author, pages, read) {
    if (!new.target) {
        throw Error("You must use the 'new' operator to call the constructor");
    }
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

Book.prototype.info = function() {
    return `${this.title} by ${this.author}, ${this.pages} pages, ${this.read ? 'read' : 'not read yet'}`;
};

const myBook = new Book('The Great Gatsby', 'F. Scott Fitzgerald', 180, true);
console.log(myBook.info());

Object.getPrototypeOf(myBook) === Book.prototype; 

console.log(Object.getPrototypeOf(myBook) === Book.prototype);

// 1
function filterEvenNumbers(num: number[])
{
    return num.filter((num) => num%2 ===0); 
}
filterEvenNumbers([1, 2, 3, 4, 5, 6]);
//2
function reverseString(a:string)
{
    return a.split("").reverse().join("");
    
}
reverseString("typescript");
// 3
type StringOrNumber = string | number;

function checkType(input: StringOrNumber)
{
        if (typeof input === "string" )
        {
            return "String";
        }
        return "Number";

}
checkType("Hello");
// 4
const getProperty = <T, K extends keyof T>(obj: T, key: K): T[K] => {
  return obj[key];
};

const user = { id: 1, name: "John Doe", age: 21 };
getProperty(user, "name");

// 5
interface Book {
  title: string;
  author: string;
  publishedYear: number;
}

interface BookWithReadStatus extends Book {
  isRead: boolean;
}

const toggleReadStatus = (book: Book): BookWithReadStatus => {
  return {
    ...book,
    isRead: true,
  };
};

const myBook = {
  title: "TypeScript Guide",
  author: "Jane Doe",
  publishedYear: 2024,
};

toggleReadStatus(myBook);

// 6
class Person{
  name: string;
  age: number;

  constructor(name: string, age:number){
    this.name =name;
    this.age = age;
  }
}
class Student extends Person{
  grade: string;

  constructor(name:string,age: number,grade:string){ 
    super(name,age) ; 
    this.grade = grade;}

  getDetails(){
     return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
}
const student = new Student("Alice", 20, "A");
student.getDetails();
// 7
 function getIntersection(num1:number[], num2:number[]){
    return num1.filter(num1 => num2.includes(num1))
 }
 getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7])
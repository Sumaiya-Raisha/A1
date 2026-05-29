#4
Those four OOP pillars help organize code so that large applications  can stay

manageable
reusable
understandable

1. Inheritance
by creating a parent class any subclass can use parent class properties and method, by doing so it make a clear code and easy to understand, manageable
class Person {
  name: string; // common
  age: number; // common
  address: string; // common

  constructor(name: string, age: number, address: string) {
    this.name = name;
    this.age = age;
    this.address = address;
  }

  // common
  getSleep(numOFhours: number) {
    console.log(`${this.name} ${numOFhours} ghonta ghumai`);
  }
}

class Student extends Person {
 
  rollNo: number;

  constructor(name: string,age: number,address: string, rollNo: number){
  
    super(name, age, address)
    this.rollNo = rollNo

  }

}

2.Polymorphism
same method in all class but it's behaiver very by class
class Person {
  getSleep() {
    console.log(`I am a Normal Happy Person.I sleep for 8 hours`);
  }
}

class Student extends Person {
  getSleep() {
    console.log(`I am a student. I sleep  7 hours`);
  }
}
3.Abstraction
set an idea so that other interface can use them 
interface MediaPlayer {
play(): void;
 pause(): void;
 stop(): void;
}

 class Musicplayer implements MediaPlayer {
   play() {
     console.log("Playing music....");
   }
   pause() {
     console.log("Music paused... ");
   }
   stop() {
     console.log(`Music stopped`);
   }
 }
 4.Encapsulation
 protect internal data by using private, protected key word
 
class BankAccount {
  public readonly userId: number;
  public userName: string;
  private _userBalance: number;

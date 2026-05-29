#3
*generic use as type safety, by using generic a code in not limited into one type it can be use any type of parameter what user want 

type Coordinates<X, Y> = [X, Y];

const coordinates1: Coordinates<number, number> = [20, 30];
const coordinates2: Coordinates<string, string> = ["20", "30"];*
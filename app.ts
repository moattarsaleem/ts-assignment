let myName: string = "moattar saleem";
console.log(myName);

let students: number[] = [25, 32, 45, 56, 67];
console.log(students);


let Result: boolean = true;
console.log(Result);

let Detail: Array<string | number> = ["moattar", 25, "zohra", 32];
console.log(Detail);


interface user {
    name: string,
    age: number,
    gender?: string
}
let user1 = {
    name: "moattar",
    age: 20,
    gender: "female"
};

let user2 = {
    name: "zohra",
    age: 20
};
console.log(user1);
console.log(user2);
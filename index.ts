// DATA TYPES

//Primitive types (number, string, boolean)
let age: number = 6;
let message: string = "hello";
let isDone: boolean = false;

// Object types (objects, arrays, tuples)
let person: object = { name: "Alice", age: 30 };
let numbers: number[] = [1, 2, 3, 4, 5];
let tuple: [string, number] = ["Alice", 8];

// Special types (any, unknown, never, void)
let uncertain: any = "could be anything";
uncertain = 42;

let unknownValue: unknown = "hello";

function throwError(message: string): never {
  throw new Error(message);
}

function logMessage(): void {
  console.log("This returns void");
}

// Null and Undefined
let nullValue: null = null;
let undefinedValue: undefined = undefined;

// NARROWING

// typeof type guards
function fn1(value: string | number) {
  if (typeof value === "string") {
    return value.toUpperCase();
  } else {
    return value * 3;
  }
}

// Truthiness narrowing
function fn2(value: string | null) {
  if (value) {
    return value.toUpperCase();
  }
}

// Equality narrowing
function fn3(value1: string | number, value2: number | boolean) {
  if (value1 === value2) {
    return value1 * value2;
  }
}

// in operator narrowing
interface Bird {
  fly: () => void;
}

interface Cat {
  meow: () => void;
}

function fn4(animal: Bird | Cat) {
  if ("fly" in animal) {
    animal.fly();
  } else {
    animal.meow();
  }
}

// instanceof narrowing
class Circle {
  getCircle() {
    console.log("this is Circle");
  }
}

class Rectangle {
  getRectangle() {
    console.log("this is Rectangle");
  }
}

function fn5(shape: Circle | Rectangle) {
  if (shape instanceof Circle) {
    shape.getCircle();
  } else {
    shape.getRectangle();
  }
}

// Type predicates
function isNum(value: unknown): value is number {
  return typeof value === "number";
}

function fn6(value: unknown) {
  return isNum(value) ? value - 3 : "this is not a number";
}

// Discriminated union
interface Man {
  sex: "male";
  property1: "this is a man";
}

interface Woman {
  sex: "female";
  property2: "this is a woman";
}

function fn7(human: Man | Woman) {
  switch (human.sex) {
    case "male":
      return human.property1;
    case "female":
      return human.property2;
  }
}

// ENUMS
enum DIRECTION {
  TOP,
  RIGHT,
  BOTTOM,
  LEFT,
}

enum StatusCode {
  Success = 200,
  NotFound = 404,
  ServerError = 500,
}

function move(direction: DIRECTION) {
  console.log(`Moving ${direction}`);
}

// Type Aliases and Interfaces
type Point = {
  x: number;
  y: number;
};

type ID = string | number;

interface Person {
  name: string;
  age: number;
  email?: string;
}

interface Person {
  sex: string;
}

interface Employee extends Person {
  employeeId: string;
  department: string;
}

type Manager = Employee & {
  teamSize: number;
};

// Union and Intersection Types
type Status = "pending" | "success" | "error";

type Named = { name: string };
type Aged = { age: number };
type PersonInfo = Named & Aged;

// FUNCTIONS

// Function with typed parameters and return type
function add(a: number, b: number): number {
  return a + b;
}

// Optional parameters
function greet(name: string, greeting?: string): string {
  return `${greeting || "Hello"}, ${name}!`;
}

// Default parameters
function multiply(a: number, b: number = 1): number {
  return a * b;
}

// Rest parameters
function sum(...numbers: number[]): number {
  return numbers.reduce((acc, curr) => acc + curr, 0);
}

// Function types
type MathOperation = (a: number, b: number) => number;
const subtract: MathOperation = (a, b) => a - b;

// CASTING
let someValue: any = "this is a string";
console.log((someValue as string).toUpperCase());

// CLASSES

class Animal {
  // Properties
  protected name: string;
  private age: number;

  // Constructor
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  // Methods
  public speak(): void {
    console.log(`${this.name} makes a sound`);
  }

  // Getter
  public get getName(): string {
    return this.name;
  }

  // Setter
  public set setName(newName: string) {
    this.name = newName;
  }
}

class Dog extends Animal {
  private breed: string;

  constructor(name: string, age: number, breed: string) {
    super(name, age);
    this.breed = breed;
  }

  // Method override
  public speak(): void {
    console.log(`${this.name} barks`);
  }

  // Static method
  static isDog(animal: Animal): boolean {
    return animal instanceof Dog;
  }
}

// Abstract class
abstract class ShapeClass {
  abstract getArea(): number;

  display(): void {
    console.log(`Area: ${this.getArea()}`);
  }
}

class Rectangle1 extends ShapeClass {
  constructor(
    private width: number,
    private height: number
  ) {
    super();
  }

  getArea(): number {
    return this.width * this.height;
  }
}

// BASIC GENERICS

// Generic functions
function identity<T>(arg: T): T {
  return arg;
}

function getFirstElement<T>(array: T[]): T | undefined {
  return array[0];
}

// Generic interfaces
interface KeyValuePair<K, V> {
  key: K;
  value: V;
}

// Generic classes
class Stack<T> {
  private items: T[] = [];

  push(item: T): void {
    this.items.push(item);
  }

  pop(): T | undefined {
    return this.items.pop();
  }

  peek(): T | undefined {
    return this.items[this.items.length - 1];
  }
}

// Constraints
interface HasLength {
  length: number;
}

function logLength<T extends HasLength>(arg: T): void {
  console.log(arg.length);
}

// BASIC UTILITY TYPES
interface User {
  id: number;
  name: string;
  email: string;
  age?: number;
}

// Partial - all properties become optional
function updateUser(user: User, updates: Partial<User>): User {
  return { ...user, ...updates };
}

// Required - all properties become required
const completeUser: Required<User> = {
  id: 1,
  name: "John",
  email: "john@example.com",
  age: 25, // Now required!
};

// Readonly - all properties become readonly
const readonlyUser: Readonly<User> = {
  id: 1,
  name: "John",
  email: "john@example.com",
};

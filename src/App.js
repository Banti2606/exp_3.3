import "./App.css";

// Base Class
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  introduce() {
    return `Hello, my name is ${this.name}.`;
  }
  role() {
    return "Person";
  }
}

// Student
class Student extends Person {
  constructor(name, age, major) {
    super(name, age);
    this.major = major;
  }
  introduce() {
    return `Hello, my name is ${this.name} and I'm studying ${this.major}.`;
  }
  role() {
    return "Student";
  }
}

// Teacher
class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }
  introduce() {
    return `Hello, my name is ${this.name} and I teach ${this.subject}.`;
  }
  role() {
    return "Teacher";
  }
}

function App() {
  const people = [
    new Person("Alex Johnson", 30),
    new Student("Emma Watson", 20, "Computer Science"),
    new Teacher("Dr. James Wilson", 45, "Mathematics"),
  ];

  return (
    <div className="container">
      <h1 className="title">Person Class Hierarchy</h1>

      <div className="cards">
        {people.map((p, i) => (
          <div className={`card ${p.role().toLowerCase()}`} key={i}>
            <h2>{p.name}</h2>
            <span className="badge">{p.role()}</span>

            <p><b>Age:</b> {p.age}</p>
            <p className="intro">{p.introduce()}</p>

            {p.major && <p><b>Major:</b> {p.major}</p>}
            {p.subject && <p><b>Teaching:</b> {p.subject}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;

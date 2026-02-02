// import "./App.css";
// import Button from "./components/button";
// function App() {
//   return (
//     <div>
//       <Button title={"Login"} />
//     </div>
//   );
// }
// export default App;


// import "./App.css";
// import { useState } from "react";
// function App() {
//   // let count = 0;
//   let [count, setCount] = useState(0);
//   function plusOne() {
//     setCount(count + 1);
//   }
//   return (
//     <div>
//       <h1>Count: {count}</h1>
//       <button onClick={plusOne}>plus one</button>
//     </div>
//   );
// }
// export default App;



// Создадим React приложение, которое будет отображать карточки футбольных команд. В каждой карточке должно содержаться название команды и список её участников. Каждая команда и её участники должны быть выдуманы. Для этого вам потребуется определить компоненты, использовать JSX, props, метод map и создать модульные стили CSS.
// const teams = [
//   {
//     name: 'Dragons United',
//     members: ['David Miller', 'Ethan Turner', 'Natalie Clark', 'Sophie Gomez', 'Tom Hanks']
//   },
//   {
//     name: 'Golden Eagles',
//     members: ['Lisa Ray', 'Harry Ford', 'Betty Cooper', 'George King', 'Alice Morgan']
//   },
//   {
//     name: 'Mighty Warriors',
//     members: ['Sam Wilson', 'John Norton', 'Emma Cartright', 'Daniel Lewis', 'Megan Stone']
//   },
//   {
//     name: 'Falcon Flyer',
//     members: ['Oscar Wilde', 'Robert Brown', 'Victoria Smith', 'Rachel Adams', 'Matthew Johns']
//   },
//   {
//     name: 'Storm Breakers',
//     members: ['Lucas White', 'Eva Taylor', 'Charles Anderson', 'Emily Johnson', 'Aaron Carter']
//   }
// ];
// 3.	Компонент App должен содержать массив данных и передавать его посредством props компоненту CardsList.
// 4.	Создайте функциональный компонент CardsList, который принимает props и передаёт их компоненту TeamCard.
// 5.	Создайте функциональный компонент TeamCard, который будет содержать и отображать данные о каждой команде (название команды и массив участников).
// Стилизуйте карточки
// 7.	Сделайте обводку со скругленными углами вокруг каждой карточки, задайте цвет фону карточки.
// Стилизуйте список карточек
// 9.	Расположите карточки вдоль экрана, добавьте отступы от краев.


import "./App.css";
import CardsList from "./components/cardsList";

const teams = [
  {
    name: "Dragons United",
    members: ["David Miller", "Ethan Turner", "Natalie Clark", "Sophie Gomez", "Tom Hanks"],
  },
  {
    name: "Golden Eagles",
    members: ["Lisa Ray", "Harry Ford", "Betty Cooper", "George King", "Alice Morgan"],
  },
  {
    name: "Mighty Warriors",
    members: ["Sam Wilson", "John Norton", "Emma Cartright", "Daniel Lewis", "Megan Stone"],
  },
  {
    name: "Falcon Flyer",
    members: ["Oscar Wilde", "Robert Brown", "Victoria Smith", "Rachel Adams", "Matthew Johns"],
  },
  {
    name: "Storm Breakers",
    members: ["Lucas White", "Eva Taylor", "Charles Anderson", "Emily Johnson", "Aaron Carter"],
  },
];

function App() {
  return (
    <div className="app">
      <h1>Football Teams</h1>
      <CardsList teams={teams} />
    </div>
  );
}

export default App;

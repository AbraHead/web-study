import React, { type SyntheticEvent } from "react"

function App(){
  // const str1 = 'text1';
  // const str2 = 'text2';

  // return <div>
  //   <p>{str1}</p>
  //   <p>{str2}</p>
  // </div>
  
  // const name='user';
  // const age = '30';

  // return <div>
  //   name: {name}
  //   age: {age}
  // </div>

  // const arr = [1,2,3]
  // return <div>
  //   <p>{arr[0]}</p>
  //   <p>{arr[1]}</p>
  //   <p>{arr[2]}</p>
  // </div>

  // const arr = [1,2,3,4,5];
  // return <ul>
  //   <li>{arr[0]}</li>
  //   <li>{arr[1]}</li>
  //   <li>{arr[2]}</li>
  //   <li>{arr[3]}</li>
  //   <li>{arr[4]}</li>
  // </ul>

  // const obj = {name:"john", surname:'smit'};
  // return <p>
  //   name: <span>{obj.name}</span>,<br />
  //   surname: <span>{obj.surname}</span>
  // </p>

  // const attr = 'block';

  // return <div id={attr}>
  //   text
  // </div>

  // const str = <p>text</p>;

  // return <div>
  //   {str}
  // </div>

  // const li1 = <li>text1</li>;
  // const li2 = <li>text2</li>;
  // const li3 = <li>text3</li>;

  // return <ul>
  //   {li1}
  //   {li2}
  //   {li3}
  // </ul>

  // const texts = (
  // <>
  //   <li>text1</li>
  //   <li>text2</li>
  //   <li>text3</li>
  // </>
  // )
  
  // return <ul>
  //   {texts}
  // </ul>

  // const str = <main>
  //   text
  // </main>;

  // return str;

  // return <table>
  //   <tbody>
  //     <tr>
  //       <td>1</td>
  //       <td>2</td>
  //     </tr>
  //     <tr>
  //       <td>3</td>
  //       <td>4</td>
  //     </tr>
  //   </tbody>
  // </table>

  // return <table>
  //   <tbody>
  //     <tr>
  //       <td>1</td>
  //       <td>2</td>
  //       <td>3</td>
  //     </tr>
  //     <tr>
  //       <td>4</td>
  //       <td>5</td>
  //       <td>6</td>
  //     </tr>
  //     <tr>
  //       <td>7</td>
  //       <td>8</td>
  //       <td>9</td>
  //     </tr>
  //   </tbody>
  // </table>

  // const num1 = 1;
  // const num2 = 2;

  // return <div>
  //   {num1 + num2}
  // </div>

  // const num1 = 3;
  // const num2 = 2;

  // return <div>
  //   result: {num1 ** num2}
  // </div>

  // const name = 'john';
  // const surname = 'smit';
  
  // return <div>
  //   result: {name + ' ' + surname}
  // </div>

  // const num = 4;

  // return <div>
  //   result: {Math.sqrt(num)}
  // </div>

  // let text;
  // const show = true;
  // if (show) {
  //   text = <p>text1</p>
  // } else {
  //   text = <p>text2</p>
  // }

  // return <div>
  //   {text}
  // </div>

  // let text;
  // const show = true;

  // if (show) {
  //   text = <p>text</p>
  // }

  // return <div>
  //   {text}
  // </div>

  // let text;
  // const isAdult = true;

  // if (isAdult) {
  //   text = "Пользователю есть 18"
  // } else {
  //   text = "Пользователю нет 18"
  // }

  // return <div>
  //   {text}
  // </div>

  // const isAdmin = true;
  // let text;

  //Условия для возврата тега в JSX
  // if (isAdmin) {
  //   text = <div><p>text</p></div>
  // }

  // return <div>
  //   {text}
  // </div>

  //Тернарный оператор в JSX
  // const show = true;

  // return <div>
  //   {show ? 'text1' : 'text2'}
  // </div>

  // return <div>
  //   {show ? <p>text1</p> : <p>text2</p>}
  // </div>

  //№1
  // const age = 19;

  // return <div>
  //   {age > 18 ? 'Пользователю есть 18' : 'Пользователю нет 18'}
  // </div>

  // Использование оператора && в JSX
  // const show = true

  // return <div>
  //   {show && <p>text</p>}
  // </div>

  // №1

  // const isAuth = true;
  // return <div>
  //   {isAuth && <p>Вы авторизованы</p>}
  // </div>

  // Инвертирование для сокращенных условий в JSX
  // Инвертирование для &&
  // const hide = false;
  // return <div>
  //   {!hide && <p>text</p>}
  // </div>

  // №1
  // const isAuth = false;
  // return <div>
  //   {!isAuth && <p>Пожалуйста, авторизуйтесь</p>}
  // </div>

  // Использование функций в React
  // function square(num) {
  //   return num ** 2;
  // }

  // function cube(num) {
  //   return num ** 3;
  // }

  // const sum = square(3) + cube(4);

  // return <div>
  //   {sum}
  // </div>

  // №1
  // function getDigitSum(num: Number){
  //   let sum = 0;
  //   let strnum = num.toString();
  //   for (let i=0; i<strnum.length;i++){
  //     sum+=parseInt(strnum[i])
  //   }
  //   return sum;
  // }

  // const sum = getDigitSum(123);
  // return <div>
  //   {sum}
  // </div>


  // Вызов функции внутри тегов в React
  // function square(num) {
  //   return num ** 2;
  // }

  // return <div>
  //   {square(3)}
  // </div>

  // function square(num){
  //   return num ** 2;
  // }

  // function cube(num){
  //   return num ** 3;
  // }

  // return <div>
  //   {square(3) + cube(4)}
  // </div>

  // №1
  // function getDigitSum(num: Number){
  //   let sum = 0;
  //   let strnum = num.toString();
  //   for (let i=0; i<strnum.length;i++){
  //     sum+=parseInt(strnum[i])
  //   }
  //   return sum;
  // }
  // const sum = getDigitSum(12345)
  // return <div>
  //   <p>{sum}</p>    
  // </div>

  // Навешивание событиый в JSX
  // function showMess() {
  //   alert('Hello')
  // }

  // return <div>
  //   <button onClick={showMess}>show</button>
  // </div>

  // №1
  // function show1() {
  //   alert(1);
  // }

  // function show2() {
  //   alert(2)
  // }

  // return <div>
  //   <button onClick={show1}>act1</button>
  //   <button onClick={show2}>act2</button>
  // </div>

  // Параметры в функции JSX
  // function showMess(name){
  //   alert("Hello, " + name);
  // }

  // return <div>
  //   <button onClick={() => showMess("user1")}>show</button>
  //   <button onClick={() => showMess("user2")}>show2</button>
  // </div>

  // №1

  // function getNumber(number: Number) {
  //   alert(number)
  // }

  // return <div>
  //   <button onClick={() => getNumber(1)}>act1</button>
  //   <button onClick={() => getNumber(2)}>act2</button>
  //   <button onClick={() => getNumber(3)}>act3</button>
  // </div>

  // Объект Event в React
  // function func(event) {
  //   console.log(event);
  // }

  // return <div>
  //   <button onClick={func}>act</button>
  // </div>

  // №1
  // function funcEvent(event) {
  //   console.log(event)
  // }

  // return <div>
  //   <button onClick={funcEvent}>act</button>
  // </div>

  // №2
  // function func(event: SyntheticEvent) {
  //   console.log(event.target)
  // }
  
  // return <div>
  //   <button onClick={func}>getTarget</button>
  // </div>

  // Объект Event при передаче параметров
  // function func(arg) {
  //   console.log(arg)
  // }

  // return <div>
  //   <button onClick={() => func('eee')}>act</button>
  // </div>
  
  // № 1,2,3,4

  // function func(arg1: string, event: SyntheticEvent, arg2: string) {
  //   console.log(arg1, arg2, event)
  // }
  
  // return <div>
  //   <button onClick={event => func('eee', event, 'eee2')}>act</button>
  // </div>

  // 37. Массив тегов
  // const arr = [<p>1</p>, <p>2</p>, <p>3</p>]

  // return <div>
  //   {arr}
  // </div>

  // №1
  // const arr = [
  //   <li>1</li>,
  //   <li>2</li>,
  //   <li>3</li>,
  //   <li>4</li>,
  //   <li>5</li>
  // ]

  // return <ul>
  //   {arr}
  // </ul>

  // Формирование массива тегов в цикле React
  // const arr = []
  // for (let i = 0; i <= 9; i++) {
  //   arr.push(<p>{i}</p>)
  // }

  // return <div>
  //   {arr}
  // </div>

  // №1
  // const arr = []
  // for (let i = 0; i <= 5; i++) {
  //   arr.push(<li>{i}</li>)
  // }

  // return <ul>
  //   {arr}
  // </ul>

  // Формирование тегов из массива с данными React
  // const arr = [1,2,3,4,5];
  // const res = [];

  // for (const elem of arr) {
  //   res.push(<p>{elem}</p>)
  // }

  // return <div>
  //   {res}
  // </div>

  // const arr = [1,2,3,4,5];
  // const res = arr.map(function(item) {
  //   return <p>{item}</p>
  // })

  // return <div>
  //   {res}
  // </div>

  // №1
  const arr = ['a','b','c','d','e','d']
  const res = arr.map(function(item) {
    return <li>{item}</li>
  })

  return <ul>
    {res}
  </ul>
}

// function App() {
//   const str = 'text';
//   return (
//     <>
//       {str}
//       <input />
//       <input />
//       <input />
//     </>
//   )
// }

// function App() {
//   return (
//     <>
//       <ul>
//         <li>1</li>
//         <li>2</li>
//         <li>3</li>
//       </ul>
//       <ul>
//         <li>1-1</li>
//         <li>1-2</li>
//         <li>1-3</li>
//       </ul>
//     </>
//   )
// }

// function App() {

//   return (
//     <div className="eee">
//       <p className="p2">text_2</p>
//       <p className="p3">text_3</p>
//       <ul>
//         <li>1</li>
//         <li>2</li>
//         <li>3</li>
//         <li>4</li>
//         <li>5</li>
//         <li>6</li>
//         <li>7</li>
//         <li>8</li>
//         <li>9</li>
//         <li>10</li>
//       </ul>
//     </div>
//   )
// }

// function App() {
// 	return (
// 		<ul>
// 			<li>text1</li>
// 			<li>text2</li>
// 			<li>text3</li>
// 		</ul>
//   )
// }


export default App

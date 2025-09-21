document.getElementById("check-btn").addEventListener("click", ()=>{
 let id = document.getElementById("id-input").value;
 let table = document.getElementById("result-table");
 table.innerHTML="";

 //check length
 if (id.length !== 14 || !/^\d+$/.test(id)){
  table.innerHTML="<tr><td>Incorrect id ✖️</td></tr>";
  return;
 }

let centuryDigit = id.slice(0,1);
let year =parseInt(id.slice(1,3)) ;
let month =parseInt(id.slice(3,5)) ;
let monthDay =parseInt(id.slice(5,7));
let governorate = id.slice(7,9);
let serialNum = id.slice(9,13);
let genderDigit =parseInt(id.slice(12,13));
let checkDigit =id.slice(13);

//year of birth
let birthYear = (centuryDigit === "2" ? 1900 : 2000) + year;

//month name
let months = ["January","February","March","April","May","June","July","August","September","October","November","December"];

//gender
let gender = (genderDigit % 2 === 0)? "Female" : "Male";

//result
let results = {
  id,
  centuryDigit,
  birthYear,
  month : `${month} ${months[month-1]}`,
  monthDay,
  governorate,
  serialNum,
  gender,
  checkDigit
};

//show results
for (let x in results ){
  let row = `<tr>
  <td>${x}</td>
  <td>${results[x]}</td>
  </tr>`
  table.innerHTML += row;
}       
});

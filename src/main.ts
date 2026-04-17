
"use strict";

import './style.css'

//Skapar inferface till kursuppgifterna.
interface CourseInfo {
    coursecode: string,
    coursename: string, 
    progression: string,
    syllabus: string
} 

//Lagra kurserna i en array
let courses: CourseInfo[];

//Hämtar lagrade kurser från local storage
const loadCourses = localStorage.getItem("courses");

//Om lagrade kurser finns omvandlas JSON till JS-data. Om inga kurser finns lagrade skapa en tom array.
if(loadCourses) {
    courses = JSON.parse(loadCourses);
} else {
    courses = [];
}


// Hämtar formuläret från DOM
const courseForm = document.getElementById("courseForm") as HTMLFormElement;

//Lyssnar på submit och förhindrar att sidan laddas om.
courseForm.addEventListener("submit", (event) => {
    event.preventDefault();


//Hämtar input- och select från DOM.
const courseCodeInput = document.getElementById("coursecode") as HTMLInputElement;
const courseNameInput = document.getElementById("coursename") as HTMLInputElement;
const syllabusInput = document.getElementById("syllabus") as HTMLInputElement;
const progressionInput = document.getElementById("progression") as HTMLSelectElement;


//Skapar ett nytt kursobjekt med värden från input och select
const newCourse: CourseInfo = {
    coursecode: courseCodeInput.value,
    coursename: courseNameInput.value,
    syllabus: syllabusInput.value,
    progression: progressionInput.value
}

//Lägger till kurs i array
courses.push(newCourse);

//Lägger till i local Storage
localStorage.setItem("courses",JSON.stringify(courses));

//Rensar värdena från fältet
courseCodeInput.value = "";
courseNameInput.value = "";
syllabusInput.value = "";
progressionInput.value = "";


});

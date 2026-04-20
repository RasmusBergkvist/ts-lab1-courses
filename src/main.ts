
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
if (loadCourses) {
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

    //Hämtar span till felmeddelande från DOM
    const courseCodeError = document.getElementById("coursecode-error") as HTMLSpanElement;
    const courseNameError = document.getElementById("coursename-error") as HTMLSpanElement;
    const syllabusError = document.getElementById("syllabus-error") as HTMLSpanElement;
    const progressionError = document.getElementById("progression-error") as HTMLSpanElement;


    //Valdering
    let error: boolean = false;

    ///Rensar felmeddelande
    courseCodeError.textContent = "";
    courseNameError.textContent = "";
    syllabusError.textContent = "";
    progressionError.textContent = "";

    //Kontroll att fältet är inte är tomt. Även kontroll att kurskod innehåller 6 tecken.
    if (!courseCodeInput.value || courseCodeInput.value.length !== 6) {
        courseCodeError.textContent = "Du måste fylla i kurskod (6 tecken).";
        error = true;
    } else {
        //Kontrollera så att kurskoden inte redan är inlagd.
        for (const course of courses) {
            if (course.coursecode.toLowerCase() === courseCodeInput.value.toLowerCase()) {
                courseCodeError.textContent = "Kurskoden är redan inlagd.";
                error = true;
            }
        }
    }

    if (!courseNameInput.value) {
        courseNameError.textContent = "Du måste fylla i kursnamn.";
        error = true;
    } else {
        //Kontrollera så att kursnamet inte redan är inlagd.
        for (const course of courses) {
            if (course.coursename.toLowerCase() === courseNameInput.value.toLowerCase()) {
                courseNameError.textContent = "Kursnamnet finns redan inlagt."
            }
        }
    }

    if (!syllabusInput.value) {
        syllabusError.textContent = "Du måste fylla url till kursplan.";
        error = true;
    }

    if (!progressionInput.value) {
        progressionError.textContent = "Du måste välja progression.";
        error = true;
    }

    if (error) {
        return;
    }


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
    localStorage.setItem("courses", JSON.stringify(courses));

    printCourseList();

    //Rensar värdena från fältet
    courseCodeInput.value = "";
    courseNameInput.value = "";
    syllabusInput.value = "";
    progressionInput.value = "";

});

/* Skriva ut kurserna till DOM */

//Hämtar DIV-element från DOM.
const courseList = document.getElementById("courselist") as HTMLDivElement;


function printCourseList(): void {
    if (!courses) {
        return;
    }
//Rensar tidigare innehåll innan ny kurs läggs till
    courseList.innerHTML = "";
    if (courses.length === 0) {
        courseList.innerHTML = "Du har inte lagt till några kurser än.";
        return;
    }

//Loppar igenom courses, skapar HMTL-element och skrive ut till DOM.
    courses.forEach((course) => {
        courseList.innerHTML += `
        <article>
        <h3>${course.coursename}</h3>
        <p><strong>Kurskod:</strong> ${course.coursecode.toUpperCase()}</p>
        <p><strong>Progression:</strong> ${course.progression}</p>
        <div class="links"><a href="${course.syllabus}" class="syllabus-link">Kursplan</a>  <button class="delete-button" data-id="${course.coursecode}">Radera kurs</button></div>
        </article>
        `

    });
    

}



/*Radera kurser */
function deleteCourses(e: Event): void {
    //Skapar target för att kunna hantera classList och dataset till delete-button.
    const target = e.target as HTMLElement

    ///Kontroll att klickat element är delete-button.
    if (!target.classList.contains("delete-button")) {
        return;
    }
    // Hämtar kurskod från data-id
    const courseCode: string | undefined = target.dataset.id;

    //Avbryter om courseCode saknas
    if (!courseCode) {
        return;
    }

    // Filtrerar bort kursen   
    courses = courses.filter(course => course.coursecode !== courseCode);

    // Uppdaterar local storge
    localStorage.setItem("courses", JSON.stringify(courses));

    // Kallar på funktion och uppdaterar listan
    printCourseList();
}

printCourseList();

// Händelselyssnare för radering av kurser.
courseList.addEventListener("click", deleteCourses);


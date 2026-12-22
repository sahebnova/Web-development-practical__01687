```javascript
document.getElementById("calculateBtn")
.addEventListener("click", function() {

    let name = document.getElementById("studentName").value;

    let english = document.getElementById("english").value;
    let math = document.getElementById("math").value;
    let science = document.getElementById("science").value;
    let computer = document.getElementById("computer").value;
    let hindi = document.getElementById("hindi").value;

    let marksInput = [english, math, science, computer, hindi];

    if (name.trim() === "") {
        alert("Please enter student name!");
        return;
    }

    for (let i = 0; i < marksInput.length; i++) {
        if (marksInput[i] === "" ||
            Number(marksInput[i]) < 0 ||
            Number(marksInput[i]) > 100) {

            alert("Enter valid marks between 0 and 100!");
            return;
        }
    }

    let marks = marksInput.map(Number);

    let total = marks.reduce((sum, value) => sum + value, 0);

    let percentage = total / 5;

    let grade;

    if (percentage >= 90) {
        grade = "A+";
    }
    else if (percentage >= 80) {
        grade = "A";
    }
    else if (percentage >= 70) {
        grade = "B";
    }
    else if (percentage >= 60) {
        grade = "C";
    }
    else if (percentage >= 40) {
        grade = "D";
    }
    else {
        grade = "Fail";
    }

    document.getElementById("nameResult").innerHTML =
        "Student Name: " + name;

    document.getElementById("totalResult").innerHTML =
        "Total Marks: " + total + " / 500";

    document.getElementById("percentageResult").innerHTML =
        "Percentage: " + percentage.toFixed(2) + "%";

    document.getElementById("gradeResult").innerHTML =
        "Grade: " + grade;

    document.getElementById("result").style.display = "block";

});
```
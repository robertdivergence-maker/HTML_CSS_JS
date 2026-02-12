const calculateGrade = () => {
    // Get input values

    let name = document.getElementById("studentName").value
    let marksInput = document.getElementById("marks").value
    

    // Basic validation
    
    if (name === "") {
        alert("Name cannot be empty.")
        return;
    }
    // Validate marks (empty check)

    if (marksInput === "") {
        alert("Marks can not be empty!")
        return;
    }

     // Convert to number AFTER checking
    let marks = Number(marksInput);
    
    if (isNaN(marks) || marks < 0 || marks > 100) {
        alert("Please enter a valid details! Marks should be between 0-100.")
        return;
    }

    // Determine grade

    let grade;
    let remark;

    if (marks >= 80 && marks <= 100) {
        grade = "A"
        remark = "Excellent!"
    }else if(marks >= 70 && marks <= 79){
        grade = "B"
        remark = "Very Good!"
    }else {
        grade = "E"
        remark = "Fail - Keep trying"
    }

    // Display result using template literals 

    document.getElementById("result").innerHTML = `
        <strong>Student Name: ${name}</strong><br>
        <strong>Student Marks: ${marks}</strong><br>
        <strong>Student Grade: ${grade}</strong><br>
        <strong>Student Remark: ${remark}</strong>
    `
}
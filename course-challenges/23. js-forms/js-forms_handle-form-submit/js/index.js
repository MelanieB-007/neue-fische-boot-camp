console.clear();

const form = document.querySelector('[data-js="form"]');

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);

    console.log("firstname: ", data.firstName);
    console.log("lastname: ", data.lastName);
    console.log("age: ", data.age);
    console.log("email: ", data.email);
    console.log("complaint: ", data.complaint);
    console.log("details: ", data.details);
    console.log("badness: ", data.badness);
    console.log("orderdate: ", data.orderDate);

    const sum = Number(data.age) + Number(data.badness);
    console.log("The age-badness-sum of", data.firstName, "is", sum); 

    event.target.reset();
    event.target.elements.firstName.focus();
})



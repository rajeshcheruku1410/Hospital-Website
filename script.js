// Simple appointment form handler

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("appointmentForm");

  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const department = document.getElementById("department").value;
    const date = document.getElementById("date").value;

    if (!name || !phone || !department || !date) {
      alert("Please fill all the required fields (*)");
      return;
    }

    alert(
      `Appointment request submitted!\n\nName: ${name}\nPhone: ${phone}\nDepartment: ${department}\nDate: ${date}\n\nThe hospital will contact you soon.`
    );

    form.reset();
  });
});

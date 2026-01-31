function sendOrder(e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let phone = document.getElementById("phone").value;
  let order = document.getElementById("order").value;

  let message =
    "طلب جديد من موقع هايبر الصباحي:%0A" +
    "الاسم: " + name + "%0A" +
    "رقم الموبايل: " + phone + "%0A" +
    "الطلب:%0A" + order;

  window.open(
    "https://wa.me/201552055406?text=" + message,
    "_blank"
  );
}
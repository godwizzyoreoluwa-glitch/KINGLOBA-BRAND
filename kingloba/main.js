// WhatsApp business number: Nigeria country code +234, without the first zero.
const BUSINESS_WHATSAPP = "2349048337661";
document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("order-modal");
  const form = document.getElementById("order-form");
  const service = document.getElementById("order-service");
  const nav = document.getElementById("main-nav");
  const menu = document.querySelector(".menu-toggle");
  function openOrder(product) {
    const match = [...service.options].find(o => o.text.toLowerCase() === product.toLowerCase());
    service.value = match ? match.value : "General enquiry";
    modal.classList.add("open"); modal.setAttribute("aria-hidden","false");
    document.body.style.overflow = "hidden";
    document.getElementById("customer-name").focus();
  }
  function closeOrder() {
    modal.classList.remove("open"); modal.setAttribute("aria-hidden","true");
    document.body.style.overflow = "";
  }
  document.querySelectorAll(".order-trigger").forEach(link => link.addEventListener("click", e => {
    e.preventDefault(); openOrder(link.dataset.product || "General enquiry");
  }));
  document.querySelector(".close").addEventListener("click",closeOrder);
  modal.addEventListener("click",e => {if(e.target === modal) closeOrder();});
  document.addEventListener("keydown",e => {if(e.key === "Escape") closeOrder();});
  menu.addEventListener("click",() => {
    const opened = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded",String(opened));
    menu.setAttribute("aria-label",opened ? "Close menu" : "Open menu");
  });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click",() => nav.classList.remove("open")));
  form.addEventListener("submit",e => {
    e.preventDefault(); if(!form.reportValidity()) return;
    const d = new FormData(form);
    const message = ["Hello KINGLOBA BRAND, I would like to place an order.",
      `Name: ${d.get("name")}`,`Phone: ${d.get("phone")}`,
      `Service: ${d.get("service")}`,`Order details: ${d.get("details") || "Not provided"}`].join("\n");
    const link = `https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent(message)}`;
    window.open(link,"_blank","noopener,noreferrer"); closeOrder(); form.reset();
  });
});
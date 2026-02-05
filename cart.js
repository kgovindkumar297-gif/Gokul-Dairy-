let totalAmount = 0;

function addToCart(name, price) {
  totalAmount += price;
  document.getElementById("total").innerText =
    "Total: ₹" + totalAmount;
}

function payNow() {
  var options = {
    "key": "rzp_test_1234567890",   // 🔴 replace with your Razorpay key
    "amount": totalAmount * 100,
    "currency": "INR",
    "name": "Gokul Dairy",
    "description": "Milk & Dairy Products",
    "handler": function (response){
        alert("Payment Successful ✅\nPayment ID: " + response.razorpay_payment_id);
    },
    "theme": {
        "color": "#2e8b57"
    }
  };

  var rzp1 = new Razorpay(options);
  rzp1.open();
}
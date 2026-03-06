export const initiatePayment = (amount) => {
    const options = {
        key: "YOUR_RAZORPAY_KEY", // Razorpay dashboard mathi malse
        amount: amount * 100, // Paise ma convert karva mate
        currency: "INR",
        name: "EduSmartPro",
        description: "Course Enrollment Fee",
        handler: function (response) {
            alert("Payment Successful! ID: " + response.razorpay_payment_id);
            // Have ahiya backend API call kari ne course unlock karo
        },
        prefill: { email: "darshan@gmail.com" },
        theme: { color: "#4F46E5" }
    };
    const rzp = new window.Razorpay(options);
    rzp.open();
};
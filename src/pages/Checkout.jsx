// import { useState } from 'react';
// import { useCart } from '../contexts/CartContext';
// import { motion } from 'framer-motion';

// export default function Checkout() {
//   const { cartTotal } = useCart();
//   const [form, setForm] = useState({ name: '', address: '', city: '', pincode: '', phone: '' });
//   const [paymentMethod, setPaymentMethod] = useState('cod'); // 'cod' or 'upi'

//   const handle = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

//   const pay = (e) => {
//     e.preventDefault();
//     if (paymentMethod === 'cod') {
//       alert(`Order placed with Cash on Delivery! Amount: ₹${cartTotal}`);
//     } else {
//       alert(`Redirecting to UPI/Online Payment Gateway for ₹${cartTotal}`);
//       // Yaha aap future me real payment gateway integrate kar sakte ho
//     }
//   };

//   return (
//     <section className="container px-4 sm:px-6 lg:px-8 py-12 sm:py-16 max-w-3xl">
//       <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-8 text-center">
//         Checkout
//       </h2>

//       <motion.form
//         onSubmit={pay}
//         className="glass rounded-2xl sm:rounded-3xl p-6 sm:p-8 space-y-5 sm:space-y-6 bg-white/40 backdrop-blur-md shadow-xl"
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//       >
//         {/* User Details */}
//         <input
//           className="w-full border rounded-lg sm:rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400 text-sm sm:text-base"
//           name="name"
//           placeholder="Full Name"
//           value={form.name}
//           onChange={handle}
//           required
//         />
//         <input
//           className="w-full border rounded-lg sm:rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400 text-sm sm:text-base"
//           name="address"
//           placeholder="Address"
//           value={form.address}
//           onChange={handle}
//           required
//         />
//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//           <input
//             className="w-full border rounded-lg sm:rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400 text-sm sm:text-base"
//             name="city"
//             placeholder="City"
//             value={form.city}
//             onChange={handle}
//             required
//           />
//           <input
//             className="w-full border rounded-lg sm:rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400 text-sm sm:text-base"
//             name="pincode"
//             placeholder="Pincode"
//             value={form.pincode}
//             onChange={handle}
//             required
//           />
//         </div>
//         <input
//           className="w-full border rounded-lg sm:rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400 text-sm sm:text-base"
//           name="phone"
//           placeholder="Phone"
//           value={form.phone}
//           onChange={handle}
//           required
//         />

//         {/* Payment Method */}
//         <div className="space-y-2">
//           <p className="font-semibold text-sm sm:text-base">Select Payment Method:</p>
//           <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
//             <label
//               className={`flex-1 p-3 border rounded-lg sm:rounded-xl text-center cursor-pointer transition-colors text-sm sm:text-base ${
//                 paymentMethod === 'cod'
//                   ? 'bg-orange-500 text-white'
//                   : 'bg-white text-gray-800 hover:bg-orange-100'
//               }`}
//             >
//               <input
//                 type="radio"
//                 name="payment"
//                 value="cod"
//                 checked={paymentMethod === 'cod'}
//                 onChange={() => setPaymentMethod('cod')}
//                 className="hidden"
//               />
//               Cash on Delivery
//             </label>
//             <label
//               className={`flex-1 p-3 border rounded-lg sm:rounded-xl text-center cursor-pointer transition-colors text-sm sm:text-base ${
//                 paymentMethod === 'upi'
//                   ? 'bg-orange-500 text-white'
//                   : 'bg-white text-gray-800 hover:bg-orange-100'
//               }`}
//             >
//               <input
//                 type="radio"
//                 name="payment"
//                 value="upi"
//                 checked={paymentMethod === 'upi'}
//                 onChange={() => setPaymentMethod('upi')}
//                 className="hidden"
//               />
//               UPI / Online Payment
//             </label>
//           </div>
//         </div>

//         {/* Place Order Button */}
//         <button
//           type="submit"
//           className="w-full bg-gradient-to-r from-orange-500 to-yellow-400 text-white font-bold py-3 rounded-xl sm:rounded-2xl shadow-lg hover:scale-105 hover:shadow-xl transition-transform text-sm sm:text-lg"
//         >
//           {paymentMethod === 'cod' ? 'Place Order' : 'Proceed to Pay'}
//         </button>

//         <p className="text-center text-gray-600 mt-2 text-sm sm:text-base">
//           Total Amount:{' '}
//           <span className="font-extrabold text-orange-600">₹{cartTotal}</span>
//         </p>
//       </motion.form>
//     </section>
//   );
// }


import { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import { motion } from 'framer-motion';

export default function Checkout() {
  const { cartTotal } = useCart();

  const [form, setForm] = useState({
    name: '',
    address: '',
    city: '',
    pincode: '',
    phone: ''
  });

  const [paymentMethod, setPaymentMethod] = useState('cod');

  const handle = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const pay = async (e) => {
    e.preventDefault();

    // ✅ Basic validation
    if (!form.name || !form.address || !form.city || !form.pincode || !form.phone) {
      alert("Please fill all details");
      return;
    }

    if (paymentMethod === 'cod') {
      alert(`Order placed with Cash on Delivery! Amount: ₹${cartTotal}`);
    } else {
      try {
        const res = await fetch("http://localhost:5000/api/payment/create-checkout-session", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            amount: cartTotal,
          }),
        });

        const data = await res.json();

        if (!data.url) {
          alert("Payment session failed");
          return;
        }

        // ✅ Stripe redirect (NEW METHOD)
        window.location.href = data.url;

      } catch (err) {
        console.error(err);
        alert("Payment failed");
      }
    }
  };

  return (
    <section className="container px-4 sm:px-6 lg:px-8 py-12 sm:py-16 max-w-3xl">
      <h2 className="text-3xl font-bold mb-8 text-center">Checkout</h2>

      <motion.form
        onSubmit={pay}
        className="glass p-8 space-y-6 bg-white/40 backdrop-blur-md shadow-xl rounded-2xl"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
      >

        {/* User Details */}
        <input name="name" placeholder="Full Name" value={form.name} onChange={handle} required className="w-full border px-4 py-3 rounded-xl" />
        <input name="address" placeholder="Address" value={form.address} onChange={handle} required className="w-full border px-4 py-3 rounded-xl" />

        <div className="grid grid-cols-2 gap-4">
          <input name="city" placeholder="City" value={form.city} onChange={handle} required className="border px-4 py-3 rounded-xl" />
          <input name="pincode" placeholder="Pincode" value={form.pincode} onChange={handle} required className="border px-4 py-3 rounded-xl" />
        </div>

        <input name="phone" placeholder="Phone" value={form.phone} onChange={handle} required className="w-full border px-4 py-3 rounded-xl" />

        {/* Payment */}
        <div>
          <p className="font-semibold mb-2">Select Payment Method:</p>

          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => setPaymentMethod('cod')}
              className={`flex-1 p-3 rounded-xl ${paymentMethod === 'cod' ? 'bg-orange-500 text-white' : 'bg-gray-100'}`}
            >
              COD
            </button>

            <button
              type="button"
              onClick={() => setPaymentMethod('upi')}
              className={`flex-1 p-3 rounded-xl ${paymentMethod === 'upi' ? 'bg-orange-500 text-white' : 'bg-gray-100'}`}
            >
              Online Payment
            </button>
          </div>
        </div>

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-orange-500 text-white py-3 rounded-xl font-bold hover:scale-105 transition"
        >
          {paymentMethod === 'cod' ? 'Place Order' : 'Pay Now'}
        </button>

        <p className="text-center">
          Total: <b>₹{cartTotal}</b>
        </p>

      </motion.form>
    </section>
  );
}
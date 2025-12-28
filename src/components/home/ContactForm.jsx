import { useState } from "react";
import { FiInstagram, FiMail } from "react-icons/fi";
import Swal from "sweetalert2";

export default function ContactForm() {
  const [form, setForm] = useState({
    subject: "Request From Pinkify",
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const submitForm = async (e) => {
    e.preventDefault();
    const formToSend = new FormData();
    formToSend.append("access_key", import.meta.env.VITE_WEB3FORMS_ACCESS_KEY);
    formToSend.append("name", form.name);
    formToSend.append("email", form.email);
    formToSend.append("subject", form.subject);
    formToSend.append("message", form.message);

    // Post Form Data
    // try {
    //   const request = await fetch("https://api.web3forms.com/submit", {
    //     method: "POST",
    //     body: formToSend,
    //   });

    //   if (request.ok) {
    //     setForm({ ...form, name: "", email: "", message: "" });
    //     Swal.fire({
    //         icon: "success",
    //         title: "Sent Successfully!",
    //         text: "We'll get back to you soon.💜",
    //         confirmButtonColor: "#7c3aed"
    //     });
    //   }
    // } catch (err) {
    //   console.log(err.message);
    // }
  };

  return (
    <section id="contact" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row gap-20">
        <div className="md:w-1/3 text-center md:text-left">
          <h2 className="text-6xl font-black text-gray-900 mb-8 uppercase italic leading-[0.8]">
            Say <br />
            Hello.
          </h2>
          <p className="text-gray-500 text-lg mb-12">
            Need styling advice or order help? Our team is just one message
            away.
          </p>
          <div className="flex justify-center md:justify-start gap-6 text-purple-600">
            <FiInstagram
              size={28}
              className="cursor-pointer hover:scale-110 transition-transform"
            />
            <FiMail
              size={28}
              className="cursor-pointer hover:scale-110 transition-transform"
            />
          </div>
        </div>

        <div className="md:w-2/3">
          <form className="grid grid-cols-1 gap-8" onSubmit={submitForm}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">
                  Full Name
                </label>
                <input
                  onChange={handleChange}
                  name="name"
                  value={form.name}
                  type="text"
                  placeholder="John Doe"
                  className="w-full bg-gray-50 border-none rounded-2xl px-6 py-5 shadow-inner focus:ring-2 focus:ring-purple-600 outline-none"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">
                  Email Address
                </label>
                <input
                  onChange={handleChange}
                  name="email"
                  value={form.email}
                  type="email"
                  placeholder="john@example.com"
                  className="w-full bg-gray-50 border-none rounded-2xl px-6 py-5 shadow-inner focus:ring-2 focus:ring-purple-600 outline-none"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">
                Your Message
              </label>
              <textarea
                onChange={handleChange}
                name="message"
                value={form.message}
                rows="6"
                placeholder="Tell us everything..."
                className="w-full bg-gray-50 border-none rounded-3xl px-6 py-5 shadow-inner focus:ring-2 focus:ring-purple-600 outline-none"
                required></textarea>
            </div>
            <button
              type="submit"
              className="bg-gray-900 text-white font-black py-6 rounded-2xl shadow-2xl hover:bg-purple-600 transition-all active:scale-95 uppercase tracking-[0.2em] text-sm">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

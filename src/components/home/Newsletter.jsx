import { FiMail } from "react-icons/fi";

export default function Newsletter() {
  return (
    <section className="mx-6 my-10 rounded-[50px] py-20 bg-gray-900 px-6 text-center text-white overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 bg-purple-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-pink-500 rounded-full blur-3xl"></div>
      </div>
      <div className="relative z-10 max-w-3xl mx-auto">
        <FiMail className="mx-auto text-6xl mb-6 text-purple-400" />
        <h2 className="text-4xl md:text-5xl font-black mb-6 uppercase italic">
          Join the Movement
        </h2>
        <p className="mb-10 opacity-70 text-lg font-light">
          Get early access to drops, exclusive discounts, and fashion tips.
        </p>
        <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
          <input
            type="email"
            placeholder="Email Address"
            className="flex-1 px-8 py-4 rounded-full bg-white/10 border border-white/20 text-white outline-none focus:bg-white focus:text-black transition-all"
          />
          <button className="bg-purple-600 text-white px-10 py-4 rounded-full font-black uppercase tracking-widest hover:cursor-pointer hover:bg-purple-700 transition-colors shadow-xl shadow-purple-500/20">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}

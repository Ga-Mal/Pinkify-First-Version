import { FiStar } from "react-icons/fi";

const testimonials = [
  {
    id: 1,
    name: "Sarah J.",
    text: "The quality of the clothes is just amazing! Pinkify is my new go-to store.",
    rating: 5,
  },
  {
    id: 2,
    name: "Mona Ali",
    text: "Fast shipping and very elegant packaging. Highly recommended!",
    rating: 5,
  },
  {
    id: 3,
    name: "Layla K.",
    text: "Beautiful designs that you can't find anywhere else. Love it!",
    rating: 4,
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <h2 className="text-center text-3xl font-black mb-16 uppercase italic tracking-widest">
        Our Community
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {testimonials.map((item) => (
          <div
            key={item.id}
            className="bg-white p-10 rounded-[40px] shadow-2xl shadow-purple-100 border border-gray-50 text-center flex flex-col items-center">
            <div className="flex gap-1 mb-6">
              {[...Array(item.rating)].map((_, i) => (
                <FiStar key={i} className="fill-purple-600 text-purple-600" />
              ))}
            </div>
            <p className="text-gray-600 italic text-lg mb-8 leading-relaxed">
              "{item.text}"
            </p>
            <h5 className="font-black text-gray-900 tracking-widest uppercase">
              — {item.name}
            </h5>
          </div>
        ))}
      </div>
    </section>
  );
}

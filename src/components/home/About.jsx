export default function About() {
  return (
    <section className="py-24 bg-purple-50 px-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-16">
        <div className="md:w-1/2 relative">
          <div className="absolute -top-4 -left-4 w-full h-full border-2 border-purple-200 rounded-2xl"></div>
          <img
            src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=2071&auto=format&fit=crop"
            className="relative z-3 rounded-2xl shadow-2xl"
            alt="About Pinkify"
          />
        </div>
        <div className="md:w-1/2 text-center md:text-left">
          <h2 className="text-4xl font-black text-gray-900 mb-6 uppercase italic leading-tight">
            Empowering Women <br />
            Through Style
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-8">
            At <span className="font-bold text-purple-600 italic">Pinkify</span>
            , we believe fashion is the ultimate form of self-expression. We
            don't just follow trends; we create pieces that tell your story.
          </p>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <h4 className="text-2xl font-bold text-purple-600">12k+</h4>
              <p className="text-xs text-gray-400 uppercase font-bold">Fans</p>
            </div>
            <div>
              <h4 className="text-2xl font-bold text-purple-600">50+</h4>
              <p className="text-xs text-gray-400 uppercase font-bold">
                Partners
              </p>
            </div>
            <div>
              <h4 className="text-2xl font-bold text-purple-600">24h</h4>
              <p className="text-xs text-gray-400 uppercase font-bold">
                Shipping
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

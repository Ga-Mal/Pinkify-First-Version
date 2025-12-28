import { FiTruck, FiRefreshCw, FiShield, FiStar } from "react-icons/fi";

export default function TrustBadges() {
  return (
    <section className="py-10 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="flex items-center gap-4 justify-center">
          <FiTruck className="text-purple-600" size={24} />
          <span className="text-sm font-bold uppercase tracking-tighter">
            Fast Delivery
          </span>
        </div>
        <div className="flex items-center gap-4 justify-center">
          <FiRefreshCw className="text-purple-600" size={24} />
          <span className="text-sm font-bold uppercase tracking-tighter">
            Easy Returns
          </span>
        </div>
        <div className="flex items-center gap-4 justify-center">
          <FiShield className="text-purple-600" size={24} />
          <span className="text-sm font-bold uppercase tracking-tighter">
            Secure Payment
          </span>
        </div>
        <div className="flex items-center gap-4 justify-center">
          <FiStar className="text-purple-600" size={24} />
          <span className="text-sm font-bold uppercase tracking-tighter">
            Top Quality
          </span>
        </div>
      </div>
    </section>
  );
}

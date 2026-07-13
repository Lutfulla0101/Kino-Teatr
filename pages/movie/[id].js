import { useState } from "react";
import { movies } from "../../data/movies";
import Link from "next/link";
import { useRouter } from "next/router";

export default function MovieDetail() {
  const router = useRouter();
  const { id } = router.query;
  const movie = movies.find((m) => m.id === parseInt(id));

  const [selectedSection, setSelectedSection] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [selectedShowtime, setSelectedShowtime] = useState(null);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");

  if (!movie) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Kino topilmadi</h1>
          <Link href="/" className="text-purple-300 hover:text-purple-200">
            Bosh sahifaga qaytish
          </Link>
        </div>
      </div>
    );
  }

  const seatSections = [
    {
      id: "premium",
      name: "Premium",
      seats: 12,
      priceMultiplier: 2,
      color: "from-yellow-400 to-yellow-600",
      borderColor: "border-yellow-400",
      textColor: "text-yellow-400",
      rows: 3,
      cols: 4,
      distanceFromScreen: "2-4 metr"
    },
    {
      id: "vip",
      name: "VIP",
      seats: 20,
      priceMultiplier: 1.5,
      color: "from-purple-400 to-purple-600",
      borderColor: "border-purple-400",
      textColor: "text-purple-400",
      rows: 4,
      cols: 5,
      distanceFromScreen: "5-8 metr"
    },
    {
      id: "regular",
      name: "Oddiy",
      seats: 60,
      priceMultiplier: 1,
      color: "from-blue-400 to-blue-600",
      borderColor: "border-blue-400",
      textColor: "text-blue-400",
      rows: 6,
      cols: 10,
      distanceFromScreen: "9-14 metr"
    }
  ];

  const generateSeats = (section) => {
    const seats = [];
    for (let row = 0; row < section.rows; row++) {
      for (let col = 0; col < section.cols; col++) {
        // Randomly mark 20-30% of seats as booked
        const isBooked = Math.random() < 0.25;
        seats.push({
          id: `${section.id}-${row}-${col}`,
          row: row + 1,
          col: col + 1,
          price: Math.round(movie.price * section.priceMultiplier),
          distance: calculateDistance(row, section.id),
          isBooked: isBooked
        });
      }
    }
    return seats;
  };

  const calculateDistance = (row, sectionId) => {
    const baseDistance = sectionId === "premium" ? 2 : sectionId === "vip" ? 4 : 7;
    return `${baseDistance + row}-${baseDistance + row + 1} metr`;
  };

  const handleSectionClick = (section) => {
    setSelectedSection(section.id);
    setSelectedSeats([]);
    setShowBookingForm(false);
    setBookingConfirmed(false);
  };

  const handleSeatClick = (seat) => {
    if (seat.isBooked) return; // Prevent selecting booked seats
    
    setSelectedSeats((prev) => {
      const isSelected = prev.find((s) => s.id === seat.id);
      if (isSelected) {
        return prev.filter((s) => s.id !== seat.id);
      } else {
        return [...prev, seat];
      }
    });
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    setBookingConfirmed(true);
    setShowBookingForm(false);
  };

  const currentSection = seatSections.find(s => s.id === selectedSection);
  const currentSeats = currentSection ? generateSeats(currentSection) : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <Link href="/" className="inline-block mb-8 text-purple-300 hover:text-purple-200 transition-colors">
          ← Bosh sahifaga qaytish
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="relative">
            <img
              src={movie.image}
              alt={movie.title}
              className="w-full rounded-2xl shadow-2xl"
            />
          </div>
          <div className="text-white">
            <h1 className="text-4xl font-bold mb-4">{movie.title}</h1>
            <p className="text-xl text-purple-200 mb-4">{movie.genre}</p>
            <p className="text-lg text-gray-300 mb-6">{movie.description}</p>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                <p className="text-purple-300 text-sm">Reyting</p>
                <p className="text-2xl font-bold text-yellow-400">⭐ {movie.rating}</p>
              </div>
              <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                <p className="text-purple-300 text-sm">Davomiylik</p>
                <p className="text-2xl font-bold">{movie.duration}</p>
              </div>
              <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                <p className="text-purple-300 text-sm">Boshlang'ich narx</p>
                <p className="text-2xl font-bold">{movie.price.toLocaleString()} so'm</p>
              </div>
              <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                <p className="text-purple-300 text-sm">Sessiyalar</p>
                <p className="text-2xl font-bold">{movie.showtimes.length} ta</p>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-4">Sessiyani tanlang</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {movie.showtimes.map((showtime, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedShowtime(showtime)}
                    className={`p-3 rounded-xl border-2 transition-all ${
                      selectedShowtime === showtime
                        ? "border-purple-500 bg-purple-500/30"
                        : "border-purple-500/30 bg-white/10 hover:border-purple-400"
                    }`}
                  >
                    <p className="font-semibold">{showtime.date}</p>
                    <p className="text-purple-300">{showtime.time}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {!selectedSection ? (
          <div>
            <h2 className="text-3xl font-bold text-white mb-8 text-center">
              Zal bo'limini tanlang
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {seatSections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => handleSectionClick(section)}
                  className="group relative overflow-hidden rounded-2xl bg-white/10 backdrop-blur-sm p-6 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/30 border-2 border-transparent hover:border-purple-500"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${section.color} opacity-20 group-hover:opacity-30 transition-opacity`} />
                  <div className="relative">
                    <h3 className={`text-2xl font-bold mb-2 ${section.textColor}`}>
                      {section.name}
                    </h3>
                    <p className="text-white mb-4">{section.seats} ta o'rindiq</p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-white">
                        {Math.round(movie.price * section.priceMultiplier).toLocaleString()} so'm
                      </span>
                      <span className="text-purple-200 text-sm">
                        {section.distanceFromScreen}
                      </span>
                    </div>
                    <div className="mt-4 flex items-center justify-center">
                      <div className={`w-full h-2 rounded-full bg-gradient-to-r ${section.color}`} />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div>
            <button
              onClick={() => setSelectedSection(null)}
              className="mb-6 text-purple-300 hover:text-purple-200 transition-colors"
            >
              ← Bo'limlarga qaytish
            </button>

            <h2 className="text-3xl font-bold text-white mb-2 text-center">
              {currentSection.name} bo'limi
            </h2>
            <p className="text-purple-200 text-center mb-8">
              O'rindiqni tanlang - {currentSection.seats} ta o'rindiq mavjud
            </p>

            <div className="bg-black/30 rounded-3xl p-8 backdrop-blur-sm mb-8">
              <div className="mb-8">
                <div className="w-full h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-t-full flex items-center justify-center">
                  <span className="text-white font-semibold text-sm">EKRAN</span>
                </div>
                <div className="w-full h-4 bg-gradient-to-b from-purple-500/50 to-transparent" />
              </div>

              <div className="flex flex-col items-center gap-2">
                {currentSeats.reduce((rows, seat, index) => {
                  if (index % currentSection.cols === 0) rows.push([]);
                  rows[rows.length - 1].push(seat);
                  return rows;
                }, []).map((rowSeats, rowIndex) => (
                  <div key={rowIndex} className="flex gap-2">
                    {rowSeats.map((seat) => (
                      <div
                        key={seat.id}
                        onClick={() => handleSeatClick(seat)}
                        className={`w-8 h-8 rounded-lg transition-all duration-200 flex items-center justify-center text-xs font-semibold ${
                          seat.isBooked
                            ? "bg-gray-600 text-gray-400 cursor-not-allowed opacity-50"
                            : selectedSeats.find((s) => s.id === seat.id)
                            ? "bg-gradient-to-br from-purple-500 to-pink-500 text-white scale-110 shadow-lg shadow-purple-500/50 cursor-pointer"
                            : "bg-gradient-to-br from-white/20 to-white/10 text-white hover:from-white/30 hover:to-white/20 hover:scale-105 cursor-pointer"
                        }`}
                      >
                        {seat.isBooked ? "×" : seat.col}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {selectedSeats.length > 0 && !showBookingForm && !bookingConfirmed && (
              <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900 via-purple-900 to-slate-900 p-6 border-t border-purple-500/30">
                <div className="container mx-auto">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-white">
                        {selectedSeats.length} ta o'rindiq tanlandi
                      </h3>
                      <p className="text-purple-200">
                        {selectedSeats.map((s, i) => `${i + 1}. ${s.row}-qator, ${s.col}-o'rindiq`).join(', ')}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-bold text-yellow-400">
                        {selectedSeats.reduce((sum, seat) => sum + seat.price, 0).toLocaleString()} so'm
                      </p>
                      <button 
                        onClick={() => setShowBookingForm(true)}
                        className="mt-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-full font-semibold hover:from-purple-600 hover:to-pink-600 transition-all"
                      >
                        Buyurtma berish
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {showBookingForm && (
              <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
                <div className="bg-gradient-to-br from-slate-800 to-purple-900 rounded-2xl p-8 max-w-md w-full">
                  <h2 className="text-2xl font-bold text-white mb-6">Buyurtma ma'lumotlari</h2>
                  <form onSubmit={handleBookingSubmit}>
                    <div className="mb-4">
                      <label className="block text-purple-200 mb-2">Ismingiz</label>
                      <input
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        required
                        className="w-full px-4 py-3 rounded-lg bg-white/10 text-white border border-purple-500/30 focus:border-purple-500 focus:outline-none"
                        placeholder="Ismingizni kiriting"
                      />
                    </div>
                    <div className="mb-4">
                      <label className="block text-purple-200 mb-2">Telefon raqamingiz</label>
                      <input
                        type="tel"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        required
                        className="w-full px-4 py-3 rounded-lg bg-white/10 text-white border border-purple-500/30 focus:border-purple-500 focus:outline-none"
                        placeholder="+998 90 123 45 67"
                      />
                    </div>
                    <div className="mb-6 p-4 bg-white/10 rounded-lg">
                      <p className="text-purple-200 mb-2">Tanlangan o'rindiqlar:</p>
                      <p className="text-white font-semibold">
                        {selectedSeats.map((s, i) => `${s.row}-qator, ${s.col}-o'rindiq`).join(', ')}
                      </p>
                      <p className="text-yellow-400 text-xl font-bold mt-2">
                        Jami: {selectedSeats.reduce((sum, seat) => sum + seat.price, 0).toLocaleString()} so'm
                      </p>
                    </div>
                    <div className="flex gap-4">
                      <button
                        type="button"
                        onClick={() => setShowBookingForm(false)}
                        className="flex-1 px-6 py-3 rounded-full border border-purple-500 text-purple-300 hover:bg-purple-500/20 transition-all"
                      >
                        Bekor qilish
                      </button>
                      <button
                        type="submit"
                        className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-full font-semibold hover:from-purple-600 hover:to-pink-600 transition-all"
                      >
                        Bron qilish
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {bookingConfirmed && (
              <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
                <div className="bg-gradient-to-br from-green-800 to-emerald-900 rounded-2xl p-8 max-w-md w-full text-center">
                  <div className="text-6xl mb-4">✅</div>
                  <h2 className="text-3xl font-bold text-white mb-4">Zakaz qildingiz!</h2>
                  <p className="text-green-200 mb-2">
                    {customerName}, sizning buyurtmangiz qabul qilindi!
                  </p>
                  <p className="text-green-200 mb-6">
                    Telefon: {customerPhone}
                  </p>
                  <div className="bg-white/10 rounded-lg p-4 mb-6">
                    <p className="text-green-200 mb-2">Kinolar:</p>
                    <p className="text-white font-semibold">{movie.title}</p>
                    <p className="text-green-200 mt-2 mb-2">Sessiya:</p>
                    <p className="text-white font-semibold">
                      {selectedShowtime?.date} - {selectedShowtime?.time}
                    </p>
                    <p className="text-green-200 mt-2 mb-2">O'rindiqlar:</p>
                    <p className="text-white font-semibold">
                      {selectedSeats.map((s, i) => `${s.row}-qator, ${s.col}-o'rindiq`).join(', ')}
                    </p>
                    <p className="text-yellow-400 text-xl font-bold mt-2">
                      Jami: {selectedSeats.reduce((sum, seat) => sum + seat.price, 0).toLocaleString()} so'm
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setBookingConfirmed(false);
                      setSelectedSeats([]);
                      setSelectedSection(null);
                    }}
                    className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-full font-semibold hover:from-green-600 hover:to-emerald-600 transition-all"
                  >
                    Bosh sahifaga qaytish
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

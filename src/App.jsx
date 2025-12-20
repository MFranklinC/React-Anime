import { useState, useEffect } from "react";
import attackontitanimg from "./assets/img/attackontitan.jpg";
import narutoimg from "./assets/img/naruto.jpg";
import onepieceimg from "./assets/img/onepiece.jpg";
import myheroacademiaimg from "./assets/img/myheroacademia.jpg";
import demonslayerimg from "./assets/img/demonslayer.jpg";
import tokyoghoulimg from "./assets/img/tokyoghoul.jpg";
import deathnoteimg from "./assets/img/deathnote.jpg";
import fullmetalimg from "./assets/img/fullmetal.jpg";
import borutoimg from "./assets/img/boruto.jpg";

// Typewriter component
function Typewriter({ text, isOpen, darkMode }) {
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    if (!isOpen) {
      setDisplayText("");
      return;
    }

    let i = 0;
    const interval = setInterval(() => {
      setDisplayText(text.slice(0, i));
      i++;
      if (i > text.length) clearInterval(interval);
    }, 25);

    return () => clearInterval(interval);
  }, [text, isOpen]);

  return (
    <p className={`mt-2 ${darkMode ? "text-white" : "text-gray-700"}`}>
      {displayText}
    </p>
  );
}

// Helper to get dominant color of image
function getDominantColor(imageSrc, callback) {
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.src = imageSrc;
  img.onload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = img.width;
    canvas.height = img.height;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0);
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;

    let r = 0, g = 0, b = 0, count = 0;
    for (let i = 0; i < imageData.length; i += 40) {
      r += imageData[i];
      g += imageData[i + 1];
      b += imageData[i + 2];
      count++;
    }

    callback(
      `rgb(${Math.floor(r / count)},${Math.floor(g / count)},${Math.floor(b / count)})`
    );
  };
}

function App() {
  const animeList = [
    { title: "Attack on Titan", description: "Humanity fights giants called Titans to survive inside walled cities.", image: attackontitanimg },
    { title: "Naruto Shipuden", description: "A young ninja dreams of becoming the strongest leader, the Hokage.", image: narutoimg },
    { title: "One Piece", description: "Monkey D. Luffy searches for the legendary treasure, One Piece.", image: onepieceimg },
    { title: "My Hero Academia", description: "A quirkless boy trains to become a hero in a world of superpowers.", image: myheroacademiaimg },
    { title: "Demon Slayer", description: "A boy becomes a demon slayer to avenge his family and save his sister.", image: demonslayerimg },
    { title: "Tokyo Ghoul", description: "A student is turned into a half-ghoul and must adapt to survive.", image: tokyoghoulimg },
    { title: "Death Note", description: "A notebook allows a student to kill anyone by writing their name.", image: deathnoteimg },
    { title: "Fullmetal Alchemist: Brotherhood", description: "Two brothers use alchemy to restore their bodies after a failed experiment.", image: fullmetalimg },
    { title: "Boruto: Naruto Next Generations", description: "Naruto's son embarks on his own ninja journey, facing new challenges.", image: borutoimg },
  ];

  const [selectedAnime, setSelectedAnime] = useState(null);
  const [wishlist, setWishlist] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [colors, setColors] = useState({});

  useEffect(() => {
    animeList.forEach((anime) => {
      getDominantColor(anime.image, (color) => {
        setColors((prev) => ({ ...prev, [anime.title]: color }));
      });
    });
  }, []);

  const addToWishlist = (anime) => {
    setWishlist((prev) =>
      prev.some((item) => item.title === anime.title) ? prev : [...prev, anime]
    );
  };

  const removeFromWishlist = (title) => {
    setWishlist((prev) => prev.filter((item) => item.title !== title));
  };

  return (
    <div className={`${darkMode ? "bg-gray-900 text-white" : "bg-gray-100"} min-h-screen`}>

      {/* Header */}
      <div className={`p-5 flex justify-between items-center ${darkMode ? "bg-gray-800" : "bg-gray-500"}`}>
        <h1 className="text-2xl font-bold text-white">Anime Recommendations</h1>

        {/* ✅ FIXED DARK/LIGHT MODE BUTTON */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`px-4 py-2 rounded font-semibold transition-colors duration-300 ${
            darkMode
              ? "bg-yellow-400 text-black hover:bg-yellow-300"
              : "bg-gray-900 text-white hover:bg-gray-800"
          }`}
        >
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>

      {/* CONTENT */}
      <div className="container mx-auto p-6 flex gap-6">

        {/* LEFT: Anime List */}
        <div className="w-full lg:w-3/4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {animeList.map((anime, index) => {
            const isOpen = selectedAnime?.title === anime.title;
            const bgColor = darkMode ? "#2d2d2d" : colors[anime.title];

            return (
              <div
                key={index}
                style={{ backgroundColor: bgColor }}
                className="rounded-lg shadow-lg overflow-hidden"
              >
                <img
                  src={anime.image}
                  alt={anime.title}
                  className="w-full h-48 object-cover"
                  onClick={() => setSelectedAnime(isOpen ? null : anime)}
                />

                <div className="p-4 bg-black/60 text-white">
                  <h3 className="text-lg font-bold">{anime.title}</h3>

                  {isOpen && (
                    <Typewriter text={anime.description} isOpen={isOpen} darkMode />
                  )}

                  <button
                    onClick={() => addToWishlist(anime)}
                    className="mt-3 bg-red-500 px-3 py-1 rounded hover:bg-red-600"
                  >
                    ❤️ Add to Wishlist
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* RIGHT: Wishlist */}
        <div className="hidden lg:block w-1/4 sticky top-20 h-fit">
          <h2 className="text-xl font-bold mb-4"> My Anime</h2>

          {wishlist.length === 0 && <p className="text-gray-400">No anime yet</p>}

          <div className="space-y-3">
            {wishlist.map((anime, index) => (
              <div
                key={index}
                className="flex items-center gap-3 bg-white text-black p-2 rounded shadow"
              >
                <img src={anime.image} className="w-12 h-12 object-cover rounded" />
                <p className="flex-1 text-sm font-semibold">{anime.title}</p>
                <button
                  onClick={() => removeFromWishlist(anime.title)}
                  className="text-red-500"
                >
                  ✖
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;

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
    <p className={`mt-2 transition-colors duration-500 ${darkMode ? "text-white" : "text-gray-700"}`}>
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
    for (let i = 0; i < imageData.length; i += 4 * 10) {
      r += imageData[i];
      g += imageData[i + 1];
      b += imageData[i + 2];
      count++;
    }

    r = Math.floor(r / count);
    g = Math.floor(g / count);
    b = Math.floor(b / count);

    callback(`rgb(${r},${g},${b})`);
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
  const [darkMode, setDarkMode] = useState(false);
  const [colors, setColors] = useState({});
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    animeList.forEach((anime) => {
      getDominantColor(anime.image, (color) => {
        setColors((prev) => ({ ...prev, [anime.title]: color }));
      });
    });
  }, []);

  // Show scroll-to-top button on mobile when user scrolls down
  useEffect(() => {
    const handleScroll = () => {
      if (window.innerWidth < 768) {
        setShowScrollTop(window.scrollY > 300);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleAnimeClick = (anime) => {
    setSelectedAnime((prev) => (prev?.title === anime.title ? null : anime));
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className={`${darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"} min-h-screen transition-colors duration-500`}>
      {/* Header */}
      <div className={`p-5 text-center flex flex-col md:flex-row justify-between items-center transition-colors duration-500 ${darkMode ? "bg-gray-800" : "bg-gray-500"}`}>
        <div className="flex items-center justify-center md:justify-start w-full">
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-2 md:mb-0">Anime Recommendations</h1>
          {/* Mobile-only emoji button next to title */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="ml-3 md:hidden bg-gray-700 text-white p-2 rounded-full shadow-md hover:bg-gray-600 transition-colors duration-300 text-xl"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>

        {/* Desktop full button */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`px-4 py-2 font-semibold rounded-lg shadow-md transition-all duration-300 transform md:inline hidden ${
            darkMode
              ? "bg-gray-700 text-white hover:bg-gray-600 hover:scale-105"
              : "bg-white text-black hover:bg-gray-200 hover:scale-105"
          }`}
        >
          {darkMode ? "Light mode ☀️" : "Dark mode 🌙"}
        </button>
      </div>

      {/* Anime List */}
      <div className="container mx-auto p-6 mt-8">
        <h2 className="font-semibold text-2xl mb-5 text-center">Top Anime Recommendations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {animeList.map((anime, index) => {
            const isOpen = selectedAnime?.title === anime.title;
            const bgColor = darkMode ? "#2d2d2d" : colors[anime.title] || "white";

            return (
              <div
                key={index}
                style={{ backgroundColor: bgColor }}
                className={`border-2 rounded-lg p-0 cursor-pointer transition-all duration-500 transform ${isOpen ? "scale-[1.03] shadow-lg" : ""} hover:scale-[1.05] hover:shadow-xl`}
              >
                <div className="relative">
                  <img
                    src={anime.image}
                    alt={anime.title}
                    className="w-full h-56 object-cover rounded-t-lg"
                    onClick={() => handleAnimeClick(anime)}
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 rounded-b-lg">
                    <h3 className="text-xl font-semibold text-white">{anime.title}</h3>
                    <div
                      className="overflow-hidden transition-all duration-500 mt-1"
                      style={{ maxHeight: isOpen ? "200px" : "0px", opacity: isOpen ? 1 : 0 }}
                    >
                      <Typewriter text={anime.description} isOpen={isOpen} darkMode={true} />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Scroll-to-top arrow button only on mobile */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 bg-gray-500 text-white p-3 rounded-full shadow-lg z-50 md:hidden hover:bg-black transition-colors duration-300"
        >
          ↑
        </button>
      )}
    </div>
  );
}

export default App;

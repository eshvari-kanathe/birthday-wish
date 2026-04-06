import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Confetti from "react-confetti";

export default function App() {
  const [step, setStep] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [confetti, setConfetti] = useState(false);
  const [lightsOn, setLightsOn] = useState(false);
  const [musicError, setMusicError] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.6);
  const [playbackRate, setPlaybackRate] = useState(1);
  const audioRef = useRef(null);

  const HER_NAME = "Ayushiii... 💖";
  const MAIN_PHOTO = "ayushi3.jpeg";
  const GALLERY = [
    { img: "./ayushi1.jpeg", caption: "🌸 " },
    { img: "./ayushi2.jpeg", caption: "🌊 " },
    { img: "./ayushi7.jpeg", caption: "🎶 " },
    { img: "./ayushi4.jpeg", caption: "💖 " },
    { img: "./ayushi8.jpeg", caption: "✨ " },
    { img: "./ayushi11.jpeg", caption: "🤝 " },
  ];

  const helloMessage = `Hello ${HER_NAME} Some friendships start at school or by chance — ours started when we were still figuring out the world, and you chose to figure it out beside me.💙`;

  const finalMessage =
    "Cheers to another year of adventure, mischief, and laughter with you! Wishing you a birthday filled with boundless joy and unforgettable celebrations.";

  // Typing effect
  useEffect(() => {
    const msg = step === 0 ? helloMessage : step === 3 ? finalMessage : "";
    if (!msg) return;
    setTypedText("");
    let i = 0;
    const id = setInterval(() => {
      setTypedText(msg.slice(0, i));
      i++;
      if (i > msg.length) clearInterval(id);
    }, 40);
    return () => clearInterval(id);
  }, [step]);

  const startMusicAndLights = async () => {
    try {
      const el = audioRef.current;
      el.volume = 0.8;
      await el.play();
      setLightsOn(true);
    } catch {
      setMusicError("Browser blocked music. Tap ▶ Play Music.");
    }
  };

  // Toggle play/pause
  const togglePlayPause = () => {
    const el = audioRef.current;
    if (!el) return;
    if (isPlaying) {
      el.pause();
      setIsPlaying(false);
    } else {
      el.play();
      setIsPlaying(true);
    }
  };

  // Handle volume
  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) audioRef.current.volume = newVolume;
  };

  // Handle speed
  const handleSpeedChange = (e) => {
    const newRate = parseFloat(e.target.value);
    setPlaybackRate(newRate);
    if (audioRef.current) audioRef.current.playbackRate = newRate;
  };
  const [open, setOpen] = useState(false); // toggle for mobile

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-br from-[#0b0f1a] to-[#15192d] text-white">
      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2 sm:gap-3">
        {/* Toggle Button for Mobile */}
        <button
          onClick={() => setOpen(!open)}
          className="sm:hidden w-10 h-10 flex items-center justify-center rounded-full 
          bg-gradient-to-r from-pink-400 to-purple-500 text-white text-lg shadow-md hover:scale-110 transition"
        >
          {open ? "✖" : "🎵"}
        </button>

        {/* Actual Controls */}
        <div
          className={`flex items-center gap-2 sm:gap-3 p-2 sm:p-3 rounded-full bg-white/10 backdrop-blur-lg border border-white/20 shadow-md transition-all
          ${
            open
              ? "opacity-100 scale-100"
              : "opacity-0 scale-90 pointer-events-none sm:opacity-100 sm:scale-100"
          }
        `}
        >
          {/* Play/Pause Button */}
          <button
            onClick={togglePlayPause}
            className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full 
            bg-gradient-to-r from-pink-400 to-purple-500 text-white text-sm sm:text-lg shadow-md hover:scale-110 transition"
          >
            {isPlaying ? "⏸" : "▶"}
          </button>

          {/* Volume Slider */}
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            onChange={handleVolumeChange}
            className="w-16 sm:w-20 accent-pink-500 cursor-pointer"
          />

          {/* Speed Dropdown */}
          <select
            value={playbackRate}
            onChange={handleSpeedChange}
            className="bg-white/20 text-[10px] sm:text-xs text-white rounded px-1 py-0.5"
          >
            <option value="0.75">0.75x</option>
            <option value="1">1x</option>
            <option value="1.25">1.25x</option>
            <option value="1.5">1.5x</option>
          </select>
        </div>
      </div>

      {/* Music Button */}
      {musicError && (
        <button
          onClick={() => audioRef.current?.play()}
          className="fixed bottom-6 right-6 z-50 w-12 h-12 flex items-center justify-center rounded-full 
                     bg-white/20 text-white shadow-lg hover:scale-110 hover:shadow-2xl transition-all duration-300"
          title="Play Music"
        >
          🎵
        </button>
      )}

      <div className="h-full w-full flex flex-col justify-center items-center">
        <AnimatePresence mode="wait">
          {/* Step 0 – Intro */}
          {step === 0 && (
            <motion.section
              key="s0"
              className="flex flex-col justify-center items-center h-full text-center"
            >
              <motion.h1
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-pink-200 via-cyan-200 to-yellow-200"
              >
                {`Hello ${HER_NAME} ✨`}
              </motion.h1>
              <p className="mt-4 text-white/85 max-w-xs text-base leading-6">
                {typedText}
              </p>
              <button
                onClick={() => setStep(1)}
                className="mt-6 px-6 py-3 rounded-2xl text-base font-semibold bg-gradient-to-r from-fuchsia-500 to-sky-500"
              >
                Continue
              </button>
            </motion.section>
          )}

          {/* Step 1 – Turn on lights */}
          {step === 1 && (
            <motion.section
              key="s1"
              className="flex flex-col justify-center items-center min-h-screen relative overflow-hidden w-full px-4 sm:px-6 lg:px-8"
            >
              {/* 🎇 Hanging Lights */}
              <div className="flex justify-center gap-3 sm:gap-6 absolute top-10 sm:top-16">
                {["#FFD93D", "#4CC9F0", "#90EE90", "#FF61A6", "#FF9F45"].map(
                  (color, i) => (
                    <motion.div key={i} className="flex flex-col items-center">
                      <div className="w-0.5 h-8 sm:h-12 bg-gray-600"></div>
                      <motion.div
                        animate={
                          lightsOn
                            ? {
                                backgroundColor: color,
                                boxShadow: `0 0 20px ${color}`,
                                scale: [1, 1.1, 1],
                              }
                            : { backgroundColor: "#222" }
                        }
                        transition={{
                          repeat: Infinity,
                          duration: 2,
                          delay: i * 0.3,
                        }}
                        className="w-6 h-6 sm:w-8 sm:h-8 rounded-full"
                      />
                    </motion.div>
                  )
                )}
              </div>

              {/* 🌟 Card */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl 
                 p-4 sm:p-6 shadow-xl text-center w-full max-w-[90%] sm:max-w-sm lg:max-w-md"
              >
                {/* ✨ Title */}
                <h2
                  className="text-base sm:text-lg lg:text-xl font-bold 
                     bg-clip-text text-transparent 
                     bg-gradient-to-r from-pink-300 via-yellow-200 to-cyan-300"
                >
                  {lightsOn
                    ? "✨ There we go — same glow, same us. Come flip through a few of our moments… 💖"
                    : "🌙 💡💕"}
                </h2>

                {/* 🎵 Buttons */}
                {!lightsOn ? (
                  <motion.button
                    onClick={async () => {
                      await startMusicAndLights();
                      setLightsOn(true);
                    }}
                    className="mt-6 px-6 sm:px-8 py-2 sm:py-3 rounded-full 
                     bg-gradient-to-r from-yellow-300 via-pink-400 to-red-400 
                     text-slate-900 font-semibold shadow-lg animate-pulse 
                     text-sm sm:text-base"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    💡 Light it up
                  </motion.button>
                ) : (
                  <motion.button
                    onClick={() => setStep(2)}
                    className="mt-6 px-6 sm:px-8 py-2 sm:py-3 rounded-full 
                     bg-gradient-to-r from-pink-400 via-purple-500 to-blue-500 
                     text-white font-semibold shadow-lg animate-pulse 
                     text-sm sm:text-base"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    ❤️ Take Me There
                  </motion.button>
                )}
              </motion.div>
            </motion.section>
          )}

          {step === 2 && (
            <motion.section
              key="s2"
              className="relative min-h-screen w-full flex flex-col items-center overflow-y-auto px-3 sm:px-6 py-6"
            >
              {/* Title */}
              <h2
                className="text-center text-xl sm:text-2xl lg:text-3xl font-bold mb-6 
                 bg-clip-text text-transparent bg-gradient-to-r 
                 from-cyan-200 via-rose-200 to-amber-200 drop-shadow-lg"
              >
                Our stories...✨
              </h2>

              {/* Main Big Memory Card */}
              <motion.div
                transition={{ repeat: Infinity, repeatType: "mirror" }}
                className="relative bg-white rounded-lg shadow-lg p-2 
                 w-[90%] sm:w-[22rem] lg:w-[20rem] 
                 h-[22rem] sm:h-[25rem] lg:h-[28rem] mb-6"
              >
                <img
                  src={`./${MAIN_PHOTO}`}
                  alt="memory"
                  className="w-full h-full object-cover rounded-md"
                />
              </motion.div>

              {/* Subtitle */}
              <p className="mb-6 text-base sm:text-lg font-bold text-white text-center">
                One frame — 
              </p>

              {/* Gallery Section */}
              <div className="flex gap-3 sm:gap-4 flex-wrap justify-center z-10 mb-10">
                {GALLERY.map((g, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      rotate: [i % 2 === 0 ? -5 : 5, i % 2 === 0 ? 5 : -5],
                    }}
                    transition={{
                      repeat: Infinity,
                      repeatType: "mirror",
                      duration: 4 + i * 0.5,
                    }}
                    className="relative bg-white rounded-lg shadow-lg p-1 
                     w-[7.5rem] sm:w-[9rem] lg:w-36 
                     h-[10rem] sm:h-[11rem] lg:h-[13rem]"
                  >
                    <img
                      src={g.img}
                      alt="memory"
                      className="w-full h-[75%] object-cover rounded-md"
                    />
                    <p className="mt-1 text-[0.7rem] sm:text-xs text-center text-slate-700">
                      {g.caption}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Button (Hidden on Mobile) */}
              {/* Button (Hidden on Mobile) */}
              <div className="w-full flex justify-center mt-4">
                <button
                  onClick={() => {
                    setStep(3); // Navigate instantly to step 3
                    setTimeout(() => {
                      setConfetti(true); // Start confetti slightly after to avoid blocking
                    }, 100); // 100ms delay
                  }}
                  className="n sm:block px-6 py-2 rounded-full 
             bg-gradient-to-r from-sky-500 to-fuchsia-500 
             text-white font-semibold shadow-lg 
             hover:scale-110 transition-transform duration-300 
             text-sm sm:text-base"
                >
                  Open your letter 🎁
                </button>
              </div>
            </motion.section>
          )}

          {step === 3 && (
            <motion.section
              key="s3"
              className="relative h-full flex flex-col items-center justify-center overflow-hidden w-full"
            >
              {/* Confetti */}
              {confetti && (
                <Confetti
                  numberOfPieces={250}
                  recycle={true}
                  gravity={0.15}
                  width={window.innerWidth}
                  height={window.innerHeight}
                />
              )}

              {/* Background Shimmer */}
              <motion.div
                className="absolute inset-0"
                animate={{
                  background: [
                    "radial-gradient(circle at top left, #ff9a9e55, transparent 70%)",
                    "radial-gradient(circle at bottom right, #fad0c455, transparent 70%)",
                    "radial-gradient(circle at top right, #a1c4fd55, transparent 70%)",
                  ],
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  repeatType: "mirror",
                }}
              />

              {/* Floating Hearts */}
              {[...Array(15)].map((_, i) => {
                const size = Math.random() * 28 + 16;
                const left = Math.random() * 100;
                const delay = Math.random() * 6;
                const duration = Math.random() * 7 + 5;
                const symbols = ["❤️", "💕", "💖", "💞"];
                const colors = ["#FF61A6", "#FFD93D", "#90EE90", "#4CC9F0"];
                return (
                  <motion.div
                    key={i}
                    className="absolute"
                    style={{
                      fontSize: `${size}px`,
                      left: `${left}%`,
                      bottom: "-60px",
                      color: colors[i % colors.length],
                      zIndex: 10,
                    }}
                    animate={{
                      y: ["0vh", "-110vh"],
                      opacity: [0, 1, 0],
                      scale: [0.8, 1.4, 1],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: duration,
                      delay: delay,
                      ease: "easeInOut",
                    }}
                  >
                    {symbols[i % symbols.length]}
                  </motion.div>
                );
              })}

              {/* Sparkles around the card */}
              {[...Array(10)].map((_, i) => (
                <motion.div
                  key={`sparkle-${i}`}
                  className="absolute text-yellow-200"
                  style={{
                    fontSize: `${Math.random() * 12 + 8}px`,
                    top: `${Math.random() * 100}%`,
                    left: `${Math.random() * 100}%`,
                  }}
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{
                    repeat: Infinity,

                    duration: Math.random() * 2 + 2,
                    delay: Math.random() * 5,
                  }}
                >
                  ✨
                </motion.div>
              ))}

              {/* Main Card */}
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1 }}
                whileHover={{ scale: 1.02, rotate: [0, -1, 1, 0] }}
                className="relative bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl border border-white/30 p-6 text-center max-w-sm z-20 overflow-hidden"
              >
                {/* Glowing border */}
                <motion.div
                  className="absolute inset-0 rounded-3xl border-2 border-pink-300/50"
                  animate={{
                    boxShadow: [
                      "0 0 10px #ff9a9e, 0 0 20px #fad0c4",
                      "0 0 15px #a1c4fd, 0 0 25px #c2e9fb",
                    ],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatType: "mirror",
                  }}
                />

                <img
                  src={`./${MAIN_PHOTO}`}
                  alt="Birthday"
                  className="w-28 h-28 object-cover rounded-full border-2 border-white/50 shadow-md mx-auto relative z-10"
                />
                <h3 className="mt-4 text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-pink-300 via-yellow-200 to-cyan-300 relative z-10">
                   Happy Birthday, {HER_NAME} 🎂
                </h3>
                <p className="mt-2 text-white/85 text-sm leading-relaxed relative z-10">
                  {finalMessage}
                </p>
                <h3 className="mt-1 text-xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-pink-300 via-yellow-200 to-cyan-300 relative z-10">
                  Bad me ????... Bad me CHAI 🍵🍵 thandi ho jati hai 😂😂 ..... 
                </h3>
              </motion.div>
            </motion.section>
          )}
        </AnimatePresence>
      </div>

      <audio ref={audioRef} src="./music.mp3" preload="auto" playsInline loop />
    </div>
  );
}

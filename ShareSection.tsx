
export default function ShareSection() {
  const shareGame = async () => {
    const shareData = {
      title: "MZANSI LIFE",
      text: "Play MZANSI LIFE - The Ultimate South African Life Simulator!",
      url: window.location.href
    };

    if (navigator.share) {
      await navigator.share(shareData);
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Game link copied!");
    }
  };

  return (
    <div className="bg-zinc-900 rounded-3xl p-6 mt-8 border border-zinc-800">
      <h2 className="text-4xl font-black mb-4">
        🔥 Share MZANSI LIFE
      </h2>

      <p className="text-lg mb-4">
        Created by Thabo Mokgatlha
      </p>

      <a
        href="https://www.facebook.com/thabo.mokgatlha.980"
        target="_blank"
        className="block bg-blue-600 hover:bg-blue-500 transition-all p-4 rounded-2xl text-center font-bold mb-4"
      >
        Follow on Facebook
      </a>

      <button
        onClick={shareGame}
        className="w-full bg-green-600 hover:bg-green-500 transition-all py-4 rounded-2xl text-2xl font-black"
      >
        Share With Friends
      </button>
    </div>
  );
}

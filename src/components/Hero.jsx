import banner from "../assets/banner.png";

export default function Hero() {
  return (
    <section
      className="bg-cover bg-center text-white py-16"
      style={{ backgroundImage: `url(${banner})` }}
    >
      <div className="text-center">
        <h2 className="text-4xl font-bold mb-2">
          Find a <span className="text-green-400">host</span> for every journey
        </h2>
        <p className="text-lg">
          Discover the best local rental properties that fit your every travel needs
        </p>
      </div>
    </section>
  );
};

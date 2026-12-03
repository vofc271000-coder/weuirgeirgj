import Hero from "./components/Hero";
import CarCard from "./components/CarCard";

function Home() {
  const cars = [
    { id: 1, name: "Chevrolet Cobalt", year: 2023, price: 250000 },
    { id: 2, name: "Chevrolet Malibu", year: 2024, price: 450000 },
    { id: 3, name: "Kia K5", year: 2023, price: 500000 },
    { id: 4, name: "BYD Chazor", year: 2024, price: 400000 }
  ];

  return (
    <div>
      <Hero />

      <section id="catalog">
        <h2>Каталог автомобилей</h2>

        {cars.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </section>
    </div>
  );
}

export default Home;
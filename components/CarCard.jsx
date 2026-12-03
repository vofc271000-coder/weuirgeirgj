function CarCard({ car }) {
  return (
    <div>
      <h3>{car.name}</h3>
      <p>Год: {car.year}</p>
      <p>Цена: {car.price} сум / день</p>
      <button>Арендовать</button>
    </div>
  );
}

export default CarCard;
import ProductCard from "./productCard";


export default function OnSaleNow() {
    return (
        <div>
            <h1>On Sale Now</h1>
            <h1>hello janith</h1>
      <ProductCard
        name="Mac book air"
        image="https://picsum.photos/id/237/200/300"
        price="1000 $"
      />
      <ProductCard
        name="Dell laptop"
        image="https://picsum.photos/200/300?grayscale" 
        price="250 $"
      />
        </div>
           
    )
}
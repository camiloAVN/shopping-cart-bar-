import { ProductGrid, Title } from "@/components";
import { initialData } from "@/seed/seed";

const products = initialData.products


export default function Home() {
  return (
    <>
    <div className="p-3 flex justify-center items-center -mt-23">
      <div className="w-full h-[500px] flex justify-center items-center rounded-4xl bg-gray-600">
        <h1>Bienvenido</h1>

      </div>
    </div>

    <Title
      title="Tienda"
      subtitle="Todos los products"
      className="mb-2 text-white"
    />
    <ProductGrid products={products}/>

    </>
  );
}

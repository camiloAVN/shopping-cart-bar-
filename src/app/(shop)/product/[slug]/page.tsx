import { initialData } from "@/seed/seed";
import notFound from "../not-found";
import { titleFont } from "@/config/fonts";
import { ProductMobileSlideShow, ProductSlideShow, QuantitySelector, SizeSelector } from "@/components";

interface Props {
    params:{
        slug:string;
    }
}

export default function({params}:Props){
     const {slug} = params;
    const product = initialData.products.find(product => product.slug == slug);

    if(!product){
        notFound();
    }


    return(
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 ">
            <div className="cols-span-1 md:col-span-2">

                <ProductMobileSlideShow
                    title={product?.title}
                    images={product?.images}
                    className="block md:hidden"
                />


                <ProductSlideShow
                    title={product?.title}
                    images={product?.images}
                    className="hidden md:block"
                />
            </div>
            <div className="col-span-1 p-5 bg-white rounded md:h-[85vh] h-fit mb-5">
                <h1 className={`${titleFont.className} antialiased font-bold text-xl`}>
                    {product?.title}
                </h1>
                <p className="text-lg mb-5">${product?.price}</p>

                <SizeSelector
                    selectedSize={product?.sizes[0]}
                    availableSizes={product?.sizes}
                />

                <QuantitySelector quantity={2}/>

                <button className="bg-[#60e011] rounded-4xl mt-5 mb-5 p-3">
                    Agregar al carrito
                </button>
                <h3 className="font-bold text-sm"> Descripcion</h3>
                <p className="font-light">
                    {product?.description}
                </p>

            </div>
        </div>
    )
}
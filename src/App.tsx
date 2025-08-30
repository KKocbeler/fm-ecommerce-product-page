import { useState } from 'react';
import './App.scss';
import Home from './components/Home/Home';
import Navbar from './components/Navbar/Navbar';
import FixedImageGallery from './components/FixedImageGallery/FixedImageGallery';

export interface ProductType {
    id: string
    brand: string;
    name: string;
    description: string;
    images: string[];
    quantity?: number;
    price: number;
    isDiscount: boolean;
    discountOdds: number;
}

function App() {
    const [cart, setCart] = useState<ProductType[]>([])
    const [selectedImageIndex, setSelectedImageIndex] = useState(0);
    const [isImageWindowOpen, setIsImageWindowOpen] = useState(false);
    const [quantity, setQuantity] = useState(0);
    const product:ProductType = {
        id: "prdct-1",
        brand: "sneakers company",
        name: "fall limited edition sneakers",
        description:  "These low-profile sneakers are your perfect casual wear companion. Featuring a durable rubber outer sole, they'll withstand everything the weather can offer.",
        images: [
            "image-product-1-thumbnail.jpg",
            "image-product-2-thumbnail.jpg",
            "image-product-3-thumbnail.jpg",
            "image-product-4-thumbnail.jpg",
        ],
        price: 250,
        isDiscount: true,
        discountOdds: 50
    };

    const finalPrice = product.isDiscount 
        ? (product.price * (100 - product.discountOdds) / 100)
        : product.price
    ;

    const addToCart = (product: ProductType, qty: number) => {
        if(qty === 0) return;

        setCart(prev => {
            const itHas = cart.find(item => item.id === product.id);

            if(itHas) {
                return prev.map(item =>
                    item.id === product.id
                        ? {...item, quantity: (item.quantity || 0) + qty}
                        : item
                );
            } else {
                return [...prev, { ...product, quantity: qty}]
            }
        })
        setQuantity(0);
    }
    return (
        <div className='container'>
            <Navbar finalPrice={finalPrice} cart={cart} setCart={setCart} />
            <Home 
                setIsImageWindowOpen={setIsImageWindowOpen}
                selectedImageIndex={selectedImageIndex}
                setSelectedImageIndex={setSelectedImageIndex}
                product={product}
                finalPrice={finalPrice}
                quantity={quantity}
                setQuantity={setQuantity}
                addToCart={addToCart}
            />
            <FixedImageGallery isImageWindowOpen={isImageWindowOpen} setIsImageWindowOpen={setIsImageWindowOpen} product={product}/>
        </div>
    )
}

export default App

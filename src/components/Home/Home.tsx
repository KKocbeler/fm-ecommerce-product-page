import type { ProductType } from "../../App";
import "./Home.scss";

interface PropsType {
    product: ProductType;
    finalPrice: number;
    quantity: number;
    setQuantity : React.Dispatch<React.SetStateAction<number>>;
    addToCart: (product: ProductType, quantity: number) => void;
    setIsImageWindowOpen: React.Dispatch<React.SetStateAction<boolean>>;
    selectedImageIndex: number;
    setSelectedImageIndex: React.Dispatch<React.SetStateAction<number>>;
}

const Home = ({setIsImageWindowOpen, selectedImageIndex, setSelectedImageIndex, product, finalPrice, setQuantity, quantity, addToCart}: PropsType) => {
  return (
    <main>
        <div className="product">
            <div className="product__image">
                <div className="main-image" onClick={() => setIsImageWindowOpen(true)}>
                    <img src={`/images/image-product-${selectedImageIndex + 1}.jpg`} alt="Product image" />
                    <button className='prev-button' onClick={() => setSelectedImageIndex(prev => prev === 0  ? 3 : prev - 1)}>
                        <img src="/images/icon-previous.svg" alt="prev button" />
                    </button>
                    <button className='next-button' onClick={() => setSelectedImageIndex(prev => prev === 3 ? 0 : prev + 1)}>
                        <img src="/images/icon-next.svg" alt="prev button" />
                    </button>
                </div>
                <div className="small-images">
                    {
                        product.images.map((img, i) => (
                            <div className={`small-image ${selectedImageIndex === i ? "active" : ""}`} key={i} onClick={() => setSelectedImageIndex(i)}>
                                <img  src={`/images/${img}`} />
                            </div>
                        ))
                    }
                </div>
            </div>
            <div className="product__content">
                <p className='brand'>{product.brand.toUpperCase()}</p>
                <h2 className='title'>{product.name}</h2>
                <p className='desc'>{product.description}</p>
                <div className="price-section">
                    <div className="price-section__top">
                        <p className='product__price'>${finalPrice.toFixed(2)}</p>
                        {
                            product.isDiscount && <p className='discount'> %{product.discountOdds}</p>
                        }
                    </div>
                    {
                        product.isDiscount && (
                            <p className="real-price">
                                <s>${product.price.toFixed(2)}</s>
                            </p>
                        )
                    }
                    
                </div>
                <div className="product__buttons">
                    <div className='product__quantity'>
                        <button type='button' onClick={() => setQuantity(Math.max(0, quantity - 1))}>
                            <img src="/images/icon-minus.svg" alt="minus button image" />
                        </button>
                        <p className='quantity'>{quantity}</p>
                        <button type='button' onClick={() => setQuantity(quantity + 1)}>
                            <img src="/images/icon-plus.svg" alt="plus button image" />
                        </button>
                    </div>
                    <button className='add' type='button' onClick={() => addToCart(product, quantity)}>
                        <span>Add to cart</span>
                    </button>
                </div>
            </div>
        </div>
    </main>
  )
}

export default Home
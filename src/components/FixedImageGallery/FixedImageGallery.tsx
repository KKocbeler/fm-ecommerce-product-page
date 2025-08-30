import { useState } from 'react';
import './FixedImageGallery.scss';
import type { ProductType } from '../../App';

interface PropsType {
    isImageWindowOpen: boolean;
    setIsImageWindowOpen: React.Dispatch<React.SetStateAction<boolean>>
    product: ProductType
}
const FixedImageGallery = ({isImageWindowOpen, setIsImageWindowOpen, product}: PropsType) => {
    const [selectedFixedImageIndex, setSelectedFixedImageIndex] = useState(0);
    return (
        <div className={`fixed-img ${isImageWindowOpen ? "show" : ""}`}>
            <div className="fixed-img__body">
                <div className="product__image">
                    <div className="main-image">
                        <img src={`/images/image-product-${selectedFixedImageIndex + 1}.jpg`} alt="Product image" />
                        <button className='prev-button' onClick={() => setSelectedFixedImageIndex(prev => prev === 0  ? 3 : prev - 1)}>
                            <img src="/images/icon-previous.svg" alt="prev button" />
                        </button>
                        <button className='next-button' onClick={() => setSelectedFixedImageIndex(prev => prev === 3 ? 0 : prev + 1)}>
                            <img src="/images/icon-next.svg" alt="prev button" />
                        </button>
                        <button className='close-button' onClick={() => setIsImageWindowOpen(false)}>
                            <img src="/images/icon-close.svg" alt="close window" />
                        </button>
                    </div>
                    <div className="small-images">
                        {
                            product.images.map((img, i) => (
                                <div className={`small-image ${selectedFixedImageIndex === i ? "active" : ""}`} key={i} onClick={() => setSelectedFixedImageIndex(i)}>
                                    <img  src={`/images/${img}`} />
                                </div>
                            ))
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}

export default FixedImageGallery
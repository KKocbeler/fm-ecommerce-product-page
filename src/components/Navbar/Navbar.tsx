import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { ProductType } from '../../App'
import "./Navbar.scss";

interface PropsType {
    finalPrice: number;
    cart: ProductType[];
    setCart: React.Dispatch<React.SetStateAction<ProductType[]>>
}

const navMenu = ["Collections", "Men", "Women", "About", "Contact"]

const Navbar = ({finalPrice, cart, setCart}: PropsType) => {

    const [isCartOpen, setIsCartOpen] = useState(false)
    const [isMobileMuneOpen, setIsMobileMenuOpen] = useState(false)
    const totalProducts = cart.reduce((acc, product) => acc + (product.quantity || 0), 0)
    const deleteItem = (id: string) => {
        setCart(prev =>
            prev.filter(item => item.id !== id)
        )
    }
  return (
    <nav>
        <div className="nav-logo">
            <button type='button' onClick={() => setIsMobileMenuOpen(!isMobileMuneOpen)}>
                <img src="/images/icon-menu.svg" alt="Open menu"/>
            </button>
            <h1>sneakers</h1>
        </div>
        <div className={`nav-menu ${isMobileMuneOpen ? "show" : ""}`}>
            <button onClick={() => setIsMobileMenuOpen(false)}>
                <img src="/images/icon-close.svg" alt="Close menu"/>
            </button>
            <ul className="nav-menu__list">
                {
                    navMenu.map((navItem, index) => (
                        <li key={index}>
                            <Link to={"/"}>{navItem}</Link>
                        </li>
                    ))
                }
            </ul>
        </div>
        <div className="nav-my-section">
            <div className="my-cart" onClick={() => setIsCartOpen(!isCartOpen)}>
                <Link to={"#myCart"}>
                    <img src="/images/icon-cart.svg" alt="My cart icon" />
                    {
                        totalProducts > 0 && (
                            <span className='product-count'>{totalProducts}</span>
                        )
                    }
                </Link>
            </div>
            <div className="my-profile">
                <Link to={"#myProfile"}>
                    <img src="/images/image-avatar.png" alt="Avatar image" />
                </Link>
            </div>
        </div>
        <section className={`mini-cart ${isCartOpen ? "show" : ""}`}>
                <h3>Cart</h3>
                {
                    cart.length > 0 ? (
                    <div className="mini-cart__products">
                        <>
                            {
                                cart.map(item => (
                                    <div className='product'>
                                        <img src={`/images/${item.images[0]}`} alt="Product image" />
                                        <div className="product-body">
                                            <h4>{item.name}</h4>
                                            <p>${finalPrice.toFixed(2)} x {item.quantity} <strong>${(finalPrice * (item.quantity || 1)).toFixed(2)}</strong></p>
                                        </div>
                                        <button type='button' onClick={() => deleteItem(item.id)}>
                                            <img src="/images/icon-delete.svg" alt="Delete button image"/>
                                        </button>
                                    </div>
                                ))
                            }
                            <button className='checkout' type='button'>Checkout</button>
                        </>
                    </div>
                    ) : (
                        <p className="empty-cart">Your cart is empty.</p>
                    )
                }
        </section>
    </nav>
  )
}

export default Navbar
import { useState } from "react";
import {
  FaShoppingCart,
  FaBars,
  FaTimes,
  FaTrash,
} from "react-icons/fa";

import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] =
    useState(false);

  const [cartOpen, setCartOpen] =
    useState(false);

  const [checkoutPage, setCheckoutPage] =
    useState(false);

  const [cart, setCart] = useState([]);

  const [category, setCategory] =
    useState("All");

  /* Payment States */

  const [cardName, setCardName] =
    useState("");

  const [cardNumber, setCardNumber] =
    useState("");

  const [expiry, setExpiry] =
    useState("");

  const [cvv, setCvv] = useState("");

  const products = [
    {
      id: 1,
      name: "Modern Headphones",
      price: 120,
      category: "Electronics",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    },

    {
      id: 2,
      name: "Smart Watch",
      price: 180,
      category: "Electronics",
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    },

    {
      id: 3,
      name: "Wireless Earbuds",
      price: 90,
      category: "Electronics",
      image:
        "https://images.unsplash.com/photo-1590658268037-6bf12165a8df",
    },

    {
      id: 4,
      name: "Men Hoodie",
      price: 75,
      category: "Men",
      image:
        "https://images.unsplash.com/photo-1556821840-3a63f95609a7",
    },

    {
      id: 5,
      name: "Women Fashion Dress",
      price: 110,
      category: "Women",
      image:
        "https://images.unsplash.com/photo-1496747611176-843222e1e57c",
    },

    {
      id: 6,
      name: "Kids Shoes",
      price: 60,
      category: "Kids",
      image:
        "https://images.unsplash.com/photo-1514989940723-e8e51635b782",
    },

    {
      id: 7,
      name: "Gold Necklace",
      price: 250,
      category: "Jewellery",
      image:
        "https://images.unsplash.com/photo-1617038220319-276d3cfab638",
    },
  ];

  const filteredProducts =
    category === "All"
      ? products
      : products.filter(
          (item) =>
            item.category === category
        );

  const addToCart = (product) => {
    const existingItem = cart.find(
      (item) => item.id === product.id
    );

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity:
                  item.quantity + 1,
              }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        {
          ...product,
          quantity: 1,
        },
      ]);
    }

    setCartOpen(true);
  };

  const increaseQuantity = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity:
                item.quantity + 1,
            }
          : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity:
                item.quantity - 1,
            }
          : item
      )
    );
  };

  const removeFromCart = (id) => {
    setCart(
      cart.filter(
        (item) => item.id !== id
      )
    );
  };

  const cartCount = cart.reduce(
    (total, item) =>
      total + item.quantity,
    0
  );

  const totalPrice = cart.reduce(
    (total, item) =>
      total +
      item.price * item.quantity,
    0
  );

  return (
    <div className="app">
      {/* Navbar */}

      <nav className="navbar">
        <h2 className="logo">
          ShopWave
        </h2>

        <div
          className={
            menuOpen
              ? "nav-links active"
              : "nav-links"
          }
        >
          <a href="#home">Home</a>

          <a href="#products">
            Products
          </a>

          <a href="#categories">
            Categories
          </a>

          <a href="#contact">
            Contact
          </a>
        </div>

        <div className="nav-right">
          <div
            className="cart-icon"
            onClick={() =>
              setCartOpen(true)
            }
          >
            <FaShoppingCart />

            <span>{cartCount}</span>
          </div>

          <div
            className="menu-icon"
            onClick={() =>
              setMenuOpen(!menuOpen)
            }
          >
            {menuOpen ? (
              <FaTimes />
            ) : (
              <FaBars />
            )}
          </div>
        </div>
      </nav>

      {/* Hero */}

      <section
        id="home"
        className="hero"
      >
        <div className="hero-content">
          <span className="badge">
            Premium Online Store
          </span>

          <h1>
            Modern Shopping Experience
          </h1>

          <p>
            Discover premium products
            with modern responsive
            shopping UI.
          </p>

          <a
            href="#products"
            className="hero-btn"
          >
            Explore Products
          </a>
        </div>
      </section>

      {/* Categories */}

      <div
        id="categories"
        className="categories"
      >
        {[
          "All",
          "Electronics",
          "Men",
          "Women",
          "Kids",
          "Jewellery",
        ].map((item) => (
          <button
            key={item}
            className={
              category === item
                ? "active-category"
                : ""
            }
            onClick={() =>
              setCategory(item)
            }
          >
            {item}
          </button>
        ))}
      </div>

      {/* Products */}

      <section
        id="products"
        className="products"
      >
        {filteredProducts.map(
          (product) => (
            <div
              className="product-card"
              key={product.id}
            >
              <div className="image-box">
                <img
                  src={product.image}
                  alt={product.name}
                />
              </div>

              <div className="product-info">
                <span>
                  {product.category}
                </span>

                <h3>{product.name}</h3>

                <p>${product.price}</p>

                <button
                  onClick={() =>
                    addToCart(product)
                  }
                >
                  Add To Cart
                </button>
              </div>
            </div>
          )
        )}
      </section>

      {/* Contact */}

      <section
        id="contact"
        className="contact"
      >
        <h2>Contact Us</h2>

        <p>support@shopwave.com</p>
      </section>

      {/* Checkout */}

      {checkoutPage && (
        <div className="checkout-page">
          <div className="checkout-card">
            <button
              className="back-btn"
              onClick={() =>
                setCheckoutPage(false)
              }
            >
              ← Back
            </button>

            <h2>Payment Details</h2>

            <p className="checkout-total">
              Total Amount: $
              {totalPrice}
            </p>

            <input
              type="text"
              placeholder="Card Holder Name"
              value={cardName}
              onChange={(e) =>
                setCardName(
                  e.target.value
                )
              }
            />

            <input
              type="text"
              placeholder="Card Number"
              value={cardNumber}
              onChange={(e) =>
                setCardNumber(
                  e.target.value
                )
              }
            />

            <div className="payment-row">
              <input
                type="text"
                placeholder="MM/YY"
                value={expiry}
                onChange={(e) =>
                  setExpiry(
                    e.target.value
                  )
                }
              />

              <input
                type="text"
                placeholder="CVV"
                value={cvv}
                onChange={(e) =>
                  setCvv(
                    e.target.value
                  )
                }
              />
            </div>

            <button
              className="pay-btn"
              disabled={
                !cardName ||
                !cardNumber ||
                !expiry ||
                !cvv
              }
              onClick={() =>
                alert(
                  "Payment Successful 🎉"
                )
              }
            >
              Pay Now
            </button>
          </div>
        </div>
      )}

      {/* Cart */}

      <div
        className={
          cartOpen
            ? "cart-drawer open"
            : "cart-drawer"
        }
      >
        <div className="cart-header">
          <h2>Your Cart</h2>

          <FaTimes
            onClick={() =>
              setCartOpen(false)
            }
          />
        </div>

        {cart.length === 0 ? (
          <p className="empty-cart">
            Your cart is empty.
          </p>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((item) => (
                <div
                  className="cart-item"
                  key={item.id}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                  />

                  <div className="cart-details">
                    <h4>{item.name}</h4>

                    <p>${item.price}</p>

                    <div className="quantity-box">
                      <button
                        disabled={
                          item.quantity ===
                          1
                        }
                        className={
                          item.quantity ===
                          1
                            ? "disabled-btn"
                            : ""
                        }
                        onClick={() =>
                          decreaseQuantity(
                            item.id
                          )
                        }
                      >
                        -
                      </button>

                      <span>
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          increaseQuantity(
                            item.id
                          )
                        }
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={() =>
                      removeFromCart(
                        item.id
                      )
                    }
                  >
                    <FaTrash />
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-footer">
              <h3>
                Total: ${totalPrice}
              </h3>

              <button
                onClick={() =>
                  setCheckoutPage(true)
                }
              >
                Checkout
              </button>
            </div>
          </>
        )}
      </div>

      {/* Overlay */}

      {cartOpen && (
        <div
          className="overlay"
          onClick={() =>
            setCartOpen(false)
          }
        ></div>
      )}
    </div>
  );
}

export default App;
import { useState } from "react";

const tshirts = [
  { id: 1, name: "Classic White Tee", price: 20, category: "Basic", image: "/images/basic1.png" },
  { id: 2, name: "Black V-Neck", price: 25, category: "Basic", image: "/images/basic2.png" },
  { id: 3, name: "Graphic Print Tee", price: 30, category: "Graphic", image: "/images/graphic1.png" },
  { id: 4, name: "Oversized Streetwear", price: 35, category: "Streetwear", image: "/images/streetwear1.png" },
  { id: 5, name: "Sports Dry-Fit", price: 28, category: "Workout", image: "/images/workout1.png" },
  { id: 6, name: "NFL Jersey", price: 60, category: "Jersey", image: "/images/jersey1.png" },
  { id: 7, name: "Religious Print Tee", price: 30, category: "Religious", image: "/images/religious1.png" },
  { id: 8, name: "Pet Lovers Tee", price: 25, category: "Pets", image: "/images/pets1.png" },
  { id: 9, name: "Botanical Nature Tee", price: 32, category: "Botanical", image: "/images/botanical1.png" },
  { id: 10, name: "Science DNA Tee", price: 34, category: "Science", image: "/images/science1.png" },
  { id: 11, name: "Mindfulness Wellness Tee", price: 29, category: "Wellness", image: "/images/wellness1.png" },
  { id: 12, name: "Pop Culture Reference Tee", price: 31, category: "PopCulture", image: "/images/popculture1.png" },
  { id: 13, name: "Brain Teaser Puzzle Tee", price: 33, category: "Puzzle", image: "/images/puzzle1.png" },
];

const sizes = ["Small", "Medium", "Large", "XL", "2X", "3X", "4X"];
const colors = ["Navy Blue", "Royal Blue", "Fire Engine Red", "Purple", "Pink", "Green", "Tie Dye"];
const nflTeams = ["Arizona Cardinals", "Buffalo Bills", "Dallas Cowboys", "Green Bay Packers", "Kansas City Chiefs", "New England Patriots", "Pittsburgh Steelers", "San Francisco 49ers", "Seattle Seahawks"];
const countries = ["United States", "Canada", "United Kingdom", "Australia", "Germany", "France", "Italy", "Spain", "Netherlands", "Sweden", "Other"];

export default function TshirtStore() {
  const [cart, setCart] = useState([]);
  const [filter, setFilter] = useState("All");
  const [checkout, setCheckout] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", address: "", city: "", state: "", zip: "", country: "United States", card: "", expiry: "", cvv: "" });

  const addToCart = (item, size, color, number) => {
    setCart([...cart, { ...item, size, color, number }]);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const filteredTshirts = filter === "All" ? tshirts : tshirts.filter(t => t.category === filter);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleCheckout = () => {
    alert(`Order placed! Shipping to: ${form.address}, ${form.city}, ${form.state}, ${form.zip}, ${form.country}`);
    setCart([]);
    setCheckout(false);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>TeeShop</h1>

      <div style={{ marginBottom: "10px" }}>
        {['All','Basic','Graphic','Streetwear','Workout','Jersey','Religious','Pets','Botanical','Science','Wellness','PopCulture','Puzzle'].map(cat => (
          <button key={cat} onClick={() => setFilter(cat)} style={{ margin: "4px", padding: "6px 10px" }}>{cat}</button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "15px" }}>
        {filteredTshirts.map(t => (
          <div key={t.id} style={{ border: "1px solid #ccc", borderRadius: "8px", padding: "10px" }}>
            <img src={t.image} alt={t.name} style={{ width: "100%", borderRadius: "4px" }} />
            <h2>{t.name}</h2>
            <p>${t.price}</p>
            <select>{sizes.map(s => <option key={s}>{s}</option>)}</select><br />
            {t.category === "Jersey" ? (
              <>
                <select>{nflTeams.map(team => <option key={team}>{team}</option>)}</select><br />
                <input type="number" placeholder="Jersey Number" /><br />
              </>
            ) : (
              <select>{colors.map(c => <option key={c}>{c}</option>)}</select>
            )}
            <br />
            <button onClick={() => addToCart(t, sizes[0], colors[0])}>Add to Cart</button>
          </div>
        ))}
      </div>

      <h2>Cart</h2>
      {cart.map((item, index) => (
        <div key={index}>{item.name} - {item.size} - {item.color} - ${item.price}</div>
      ))}
      <p>Total: ${total}</p>
      {cart.length > 0 && <button onClick={() => setCheckout(true)}>Checkout</button>}

      {checkout && (
        <div style={{ marginTop: "20px", padding: "10px", border: "1px solid #000" }}>
          <h2>Shipping & Payment</h2>
          <input placeholder="Full Name" name="name" value={form.name} onChange={handleChange} /><br />
          <input placeholder="Email" name="email" value={form.email} onChange={handleChange} /><br />
          <input placeholder="Address" name="address" value={form.address} onChange={handleChange} /><br />
          <input placeholder="City" name="city" value={form.city} onChange={handleChange} /><br />
          <input placeholder="State" name="state" value={form.state} onChange={handleChange} /><br />
          <input placeholder="ZIP" name="zip" value={form.zip} onChange={handleChange} /><br />
          <select name="country" value={form.country} onChange={handleChange}>{countries.map(c => <option key={c}>{c}</option>)}</select><br />
          <input placeholder="Card Number" name="card" value={form.card} onChange={handleChange} /><br />
          <input placeholder="Expiry" name="expiry" value={form.expiry} onChange={handleChange} /><br />
          <input placeholder="CVV" name="cvv" value={form.cvv} onChange={handleChange} /><br />
          <button onClick={handleCheckout}>Place Order</button>
        </div>
      )}
    </div>
  );
}
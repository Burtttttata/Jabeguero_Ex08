import { useState } from 'react';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
// imports

const menus = [
	{ name: "Appliances", url: "#", id: 1 },
	{ name: "Gadgets", url: "#", id: 2 },
	{ name: "Accessories", url: "#", id: 3 },
	{ name: "Clothing", url: "#", id: 4 }
];

const products = [
	{ id: 1, name: "Item 1" },
	{ id: 2, name: "Item 2" },
	{ id: 3, name: "Item 3" },
	{ id: 4, name: "Item 4" },
];

// array of objects (nav, products)

function App() {
	const [pushcarts, setCarts] = useState([]);

	const AddToCartFunc = (productName) => {
		console.log(`Added ${productName} to the cart!`);
		setCarts((pushcart) => [...pushcart, productName]);
	};
	// put name, carts array updates

	return (
		<div>
			<Navbar title="Lazado" menus={menus} />
			<main style={{ 
				display: 'flex', 
				gap: '20px', 
				backgroundColor: '#c8d0de',
				padding: '20px', 
				flexWrap: 'wrap',
				minHeight: '100vh',
				alignItems: 'flex-start',
				alignContent: 'flex-start'
			}}>
				{products.map((product) => (
					<ProductCard 
						key={product.id} 
						product={product} 
						AddToCart={AddToCartFunc} 
					/>
				))}
			</main>
		</div>
	);
	// part 1 navbar
	// part 2 main: all product cards
}

export default App;
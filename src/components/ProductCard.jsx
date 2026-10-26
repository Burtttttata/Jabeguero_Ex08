import React from 'react';

function ProductCard(props) {
	return (
		<div style={{ 
			backgroundColor: '#a7b3c7', 
			width: '150px', 
			padding: '10px' 
		}}>
			<div style={{ 
				height: '150px', 
				backgroundColor: '#93a3bd', 
				display: 'flex', 
				alignItems: 'center', 
				justifyContent: 'center' 
			}}>
				{props.product.name}
			</div>
			<button 
				onClick={() => props.AddToCart(props.product.name)}
				style={{ 
					marginTop: '10px', 
					backgroundColor: '#93a3bd', 
					padding: '10px 10px' 
				}}>
				Add to cart
			</button>
		</div>
	);
	// div1: (contains div2, button)
	// if button clicked, run le function
}

export default ProductCard;
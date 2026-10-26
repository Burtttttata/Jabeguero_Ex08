import React from 'react';
import NavItem from './NavItem';

function Navbar(props) {
	return (
		<header style={{
			display: 'flex',
			padding: '10px',
			justifyContent: 'space-between',
			alignItems: 'center',
			backgroundColor: '#a7b3c7'
		}}>
			<h1>{props.title}</h1>
			<nav style={{ display: 'flex', gap: '20px' }}>
				{props.menus.map((menu) => (
					<NavItem key={menu.id} menu={menu} />
				))}
			</nav>
		</header>
	);
	// header(navbar): contains title and navitems
}
export default Navbar;
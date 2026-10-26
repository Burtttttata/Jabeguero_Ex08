import React from 'react';

function NavItem(props) {
	return (
		<a href={props.menu.url}>
			{props.menu.name}
		</a>
	);
	// the nav things w url
}

export default NavItem;
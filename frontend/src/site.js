// Shared business details used by the page templates, meta tags and structured data.
export const site = {
	name: "Tide to Table",
	url: "https://tidetotable.com.sg",
	locale: "en_SG",
	// Main contact shown on the contact page, in the footer and in structured data.
	contactName: "Nick Chia",
	email: "nick.chia@tidetotable.com.sg",
	phone: "+6585121900",
	phoneDisplay: "+65 8512 1900",
	address: {
		street: "808 French Road #04-151, Kitchener Complex",
		locality: "Singapore",
		postalCode: "200808",
		country: "SG",
	},
};

export const pages = {
	home: {
		path: "/",
		title: "Seafood Supplier & Wholesaler in Singapore | Tide to Table",
		description: "Singapore frozen seafood supplier & wholesaler: shrimp, premium fish, crab, shellfish, dim sum and ready-to-cook products. BAP, BRC, HACCP & Halal certified.",
	},
	products: {
		path: "/products/",
		title: "Wholesale Seafood Products Singapore | Tide to Table",
		description: "Wholesale shrimp, salmon, tuna, cod, crab, scallops, fish balls, fried items and Japanese products for restaurants and caterers in Singapore.",
		breadcrumb: "Products",
	},
	contact: {
		path: "/contact-us/",
		title: "Contact Us | Tide to Table Seafood Supplier Singapore",
		description: "Contact Tide to Table for wholesale seafood enquiries in Singapore. Visit 808 French Road, Kitchener Complex, or call +65 8512 1900.",
		breadcrumb: "Contact Us",
	},
};

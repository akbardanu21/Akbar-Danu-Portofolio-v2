const Button = ({ children, variation, className = "", ...props }) => (
	<button
		{...props}
		className={`title theme-button theme-glass-control glass-cv-button mr-3 rounded-2xl px-8 py-2 shadow-md backdrop-blur-md transition duration-300 ease-in-out ${
			variation === "primary" ? "theme-button-primary" : "theme-button-secondary"
		} ${className}`}
	>
		{children}
	</button>
);

export default Button;

// Global type declarations for Polytron EV Admin Panel

// CSS module declarations
declare module "*.css" {
	const content: { [className: string]: string };
	export default content;
}

declare namespace NodeJS {
	interface ProcessEnv {
		NEXT_PUBLIC_API_BASE_URL: string;
		NEXT_PUBLIC_KEYCLOAK_URL: string;
		NEXT_PUBLIC_KEYCLOAK_REALM: string;
		NEXT_PUBLIC_KEYCLOAK_CLIENT_ID: string;
		NEXT_PUBLIC_APP_NAME: string;
		NEXT_PUBLIC_APP_VERSION: string;
		NEXT_PUBLIC_BYPASS_AUTH: string;
	}
}

// Extend Window interface for Keycloak
interface Window {
	__KEYCLOAK__?: import("keycloak-js").default;
}

// Module declarations
declare module "*.svg" {
	const content: React.FC<React.SVGProps<SVGSVGElement>>;
	export default content;
}

declare module "*.png" {
	const content: string;
	export default content;
}

declare module "*.jpg" {
	const content: string;
	export default content;
}

declare module "*.jpeg" {
	const content: string;
	export default content;
}

declare module "*.gif" {
	const content: string;
	export default content;
}

declare module "*.webp" {
	const content: string;
	export default content;
}

// Utility types
type Prettify<T> = {
	[K in keyof T]: T[K];
} & {};

type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

type RequiredFields<T, K extends keyof T> = Omit<T, K> & Required<Pick<T, K>>;

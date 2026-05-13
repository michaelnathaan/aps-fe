import Keycloak from "keycloak-js";

// Check if Keycloak is configured
const isKeycloakConfigured = Boolean(
	process.env.NEXT_PUBLIC_KEYCLOAK_URL &&
	process.env.NEXT_PUBLIC_KEYCLOAK_REALM &&
	process.env.NEXT_PUBLIC_KEYCLOAK_CLIENT_ID
);

export const keycloakConfig = {
	url: process.env.NEXT_PUBLIC_KEYCLOAK_URL || "",
	realm: process.env.NEXT_PUBLIC_KEYCLOAK_REALM || "",
	clientId: process.env.NEXT_PUBLIC_KEYCLOAK_CLIENT_ID || "",
};

// Only create Keycloak instance if configured and on client side
export const keycloak =
	typeof window !== "undefined" && isKeycloakConfigured
		? new Keycloak(keycloakConfig)
		: null;

// export const initOptions = {
// 	onLoad: "check-sso" as const,
// 	silentCheckSsoRedirectUri:
// 		typeof window !== "undefined"
// 			? `${window.location.origin}/silent-check-sso.html`
// 			: undefined,
// 	pkceMethod: "S256" as const,
// 	checkLoginIframe: false,
// };

export const initOptions = {
	onLoad: "check-sso" as const,
	pkceMethod: "S256" as const,
	checkLoginIframe: false,
};

export const getToken = (): string | null => {
	return keycloak?.token ?? null;
};

export const isAuthenticated = (): boolean => {
	return keycloak?.authenticated ?? false;
};

export const login = (): void => {
	keycloak?.login();
};

export const logout = (): void => {
	keycloak?.logout();
};

export const refreshToken = async (): Promise<boolean> => {
	try {
		const refreshed = await keycloak?.updateToken(30);
		return refreshed ?? false;
	} catch {
		return false;
	}
};

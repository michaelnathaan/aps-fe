"use client";

import type Keycloak from "keycloak-js";
import {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useState,
	type ReactNode,
} from "react";
import { initOptions, keycloak } from "./keycloak";

interface KeycloakContextType {
	keycloak: Keycloak | null;
	initialized: boolean;
	authenticated: boolean;
	token: string | null;
	login: () => void;
	logout: () => void;
	refreshToken: () => Promise<boolean>;
}

const KeycloakContext = createContext<KeycloakContextType | null>(null);

interface KeycloakProviderProps {
	children: ReactNode;
}

export function KeycloakProvider({ children }: KeycloakProviderProps) {
	const [initialized, setInitialized] = useState(false);
	const [authenticated, setAuthenticated] = useState(false);
	const [token, setToken] = useState<string | null>(null);

	useEffect(() => {
		// Check if auth should be bypassed via env variable
		const bypassAuth = process.env.NEXT_PUBLIC_BYPASS_AUTH === "true";

		// Check if Keycloak is configured (client-side check)
		const isKeycloakConfigured = Boolean(
			process.env.NEXT_PUBLIC_KEYCLOAK_URL &&
			process.env.NEXT_PUBLIC_KEYCLOAK_REALM &&
			process.env.NEXT_PUBLIC_KEYCLOAK_CLIENT_ID
		);

		// Bypass auth if explicitly set or Keycloak not configured
		if (bypassAuth || !isKeycloakConfigured) {
			console.info("[Auth] Keycloak bypassed - set NEXT_PUBLIC_BYPASS_AUTH=false and configure Keycloak to enable");
			setInitialized(true);
			setAuthenticated(true);
			return;
		}

		const kc = keycloak;
		if (!kc) {
			setInitialized(true);
			return;
		}

		const initKeycloak = async () => {
			try {
				const auth = await kc.init(initOptions);
				setAuthenticated(auth);
				setToken(kc.token ?? null);
				setInitialized(true);

				// Setup token refresh
				kc.onTokenExpired = () => {
					kc.updateToken(30).then((refreshed) => {
						if (refreshed && kc.token) {
							setToken(kc.token);
						}
					});
				};

				kc.onAuthSuccess = () => {
					setAuthenticated(true);
					setToken(kc.token ?? null);
				};

				kc.onAuthLogout = () => {
					setAuthenticated(false);
					setToken(null);
				};
			} catch (error) {
				console.error("Keycloak init error:", error);
				setInitialized(true);
			}
		};

		initKeycloak();
	}, []);

	const login = useCallback(() => {
		keycloak?.login();
	}, []);

	const logout = useCallback(() => {
		keycloak?.logout();
	}, []);

	const refreshToken = useCallback(async (): Promise<boolean> => {
		try {
			const refreshed = await keycloak?.updateToken(30);
			if (refreshed) {
				setToken(keycloak?.token ?? null);
			}
			return refreshed ?? false;
		} catch {
			return false;
		}
	}, []);

	const value = useMemo(
		() => ({
			keycloak,
			initialized,
			authenticated,
			token,
			login,
			logout,
			refreshToken,
		}),
		[initialized, authenticated, token, login, logout, refreshToken],
	);

	return (
		<KeycloakContext.Provider value={value}>
			{children}
		</KeycloakContext.Provider>
	);
}

export function useKeycloak(): KeycloakContextType {
	const context = useContext(KeycloakContext);
	if (!context) {
		throw new Error("useKeycloak must be used within a KeycloakProvider");
	}
	return context;
}

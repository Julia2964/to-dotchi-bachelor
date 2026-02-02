interface AppEnv {
    VITE_API_BASE_URL: string;
}

const rawEnv: Partial<AppEnv> = {
    VITE_API_BASE_URL: import.meta.env.VITE_API_BASE_URL, //defined in .env in root
};

const defaults: AppEnv = { //fallback
    VITE_API_BASE_URL: 'http://localhost:8080',
};

export const env: AppEnv = { //combined
    VITE_API_BASE_URL: rawEnv.VITE_API_BASE_URL ?? defaults.VITE_API_BASE_URL,
};
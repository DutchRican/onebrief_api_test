import process from 'process';


export const DEFAULT_COLOR = 'sky-blue';
export const PORT = process.env.port || 3000;
export const BASE_URL = process.env.base_url ? `${process.env.base_url}:${PORT}` : `http://localhost:${PORT}`;
export const POLLING_INTERVAL = 1000;
export const MAX_TRIES = 5;

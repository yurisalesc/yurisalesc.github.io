import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import {fileURLToPath,URL} from 'node:url';
const base=process.env.PAGES_BASE_PATH?.replace(/\/$/,'')||'';
export default defineConfig({base:base+'/',plugins:[react()],resolve:{alias:{'@':fileURLToPath(new URL('.',import.meta.url))}}});

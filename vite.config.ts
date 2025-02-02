import { defineConfig } from 'vite';
import tsconfigPaths from 'vite-tsconfig-paths';
import react from '@vitejs/plugin-react-swc';
import mkcert from 'vite-plugin-mkcert';
import { nodePolyfills} from 'vite-plugin-node-polyfills';

// https://vitejs.dev/config/
export default defineConfig({
  base: '/',
  plugins: [
    // Allows using React dev server along with building a React application with Vite.
    // https://npmjs.com/package/@vitejs/plugin-react-swc
    react(),
    // Allows using the compilerOptions.paths property in tsconfig.json.
    // https://www.npmjs.com/package/vite-tsconfig-paths
    tsconfigPaths(),
    // Create a custom SSL certificate valid for the local machine.
    // https://www.npmjs.com/package/vite-plugin-mkcert
    mkcert(),
    nodePolyfills()
  ],
  publicDir: './public',
	envDir: './',
  server: {
    // Exposes your dev server and makes it accessible for the devices in the same network.
    // host: true,
  },
  // resolve: {
  //   alias: {
  //     stream: 'stream-browserify',
  //     crypto: 'crypto-browserify',
  //     events: 'events',
  //     process: 'process',
  //     assert: 'assert',
  //   }
  // },
  // build: {
  //   rollupOptions: {
  //     external: ['stream', 'crypto', 'events', 'process', 'assert']
  //   },
  // }
  // 👇 Удалить, когда будем выкатывать в телегу и 👆 раскомментировать то, что выше
  build: {
    target: 'esnext' //browsers can handle the latest ES features
  }
});

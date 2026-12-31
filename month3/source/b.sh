npx esbuild src/main.js --bundle --outfile=out/bundle.js --loader:.woff2=dataurl --loader:.woff=dataurl --log-level=warning
npx esbuild src/texts.js --bundle --outfile=out/texts.js --loader:.woff2=dataurl --loader:.woff=dataurl --log-level=warning

.PHONY: setup run build shots

setup:
	cd reel && npm install

run:
	@echo "Reel dev server: http://localhost:$${PORT:-5174}/"
	cd reel && npx vite --port $${PORT:-5174} --strictPort

build:
	cd reel && npx vite build
	@echo "Built reel/dist/index.html (open it directly, no server needed)"

shots: build
	python3 reel/tools/shots.py

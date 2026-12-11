.PHONY: setup run build shots notes thumbs

setup:
	cd reel && npm install

run:
	@echo "Reel dev server: http://localhost:$${PORT:-5174}/"
	cd reel && npx vite --port $${PORT:-5174} --strictPort

build: notes
	cd reel && npx vite build
	@echo "Built reel/dist/index.html (open it directly, no server needed)"

shots: build
	python3 reel/tools/shots.py

notes:
	python3 reel/tools/notes.py

# presenter-window thumbnails: build, screenshot each stop, build again with them inlined
thumbs: build
	python3 reel/tools/thumbs.py
	cd reel && npx vite build

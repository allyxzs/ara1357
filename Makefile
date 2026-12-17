.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1357 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1357 demo
grafico:
	./bin/ara1357 grafico assets/grafico.svg
serve:
	./bin/ara1357 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1357 grafico /tmp/ara1357-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1357-grafico-check.svg
	./bin/ara1357 demo > /dev/null
	./bin/ara1357 audit exemplo/registros.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__

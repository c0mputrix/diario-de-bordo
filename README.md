# Diário de Bordo

App para anotar o que fiz em cada dia. Exercício de PWA do curso da EBAC, feito com HTML, CSS e JavaScript puro.

## O que dá pra fazer

- Criar uma entrada com título, data e descrição
- Ver a lista, da mais recente para a mais antiga
- Remover uma entrada
- Instalar na tela inicial e usar sem internet

Os dados ficam salvos no `localStorage`, então só aparecem no navegador em que foram criados.

## Como rodar

O service worker não funciona abrindo o arquivo direto (`file://`), precisa de um servidor local. Dá pra usar a extensão Live Server do VS Code ou:

```
npx serve
```

## Como testar offline

1. Abra o app uma vez com internet
2. No DevTools (F12), vá em Application > Service Workers e marque "Offline"
3. Recarregue a página

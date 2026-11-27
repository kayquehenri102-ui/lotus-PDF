# Lotus PDF

Aplicativo mobile-first para abrir PDFs, adicionar anotações e converter arquivos Word e Excel. O projeto usa Expo e React Native para Android, iOS e computadores pela versão web.

## Rodar no celular

```bash
npm install
npx expo start
```

Abra o QR code com o Expo Go em um Android ou iPhone. Os comandos específicos também estão disponíveis:

```bash
npm run android
npm run ios
```

## Rodar no computador

```bash
npm run web
```

Para exportar a versão web, use `npm run build:web`.

## O que já funciona

- Selecionar PDFs, documentos Word `.docx` e planilhas Excel `.xlsx` no dispositivo.
- Visualizar PDFs, navegar por páginas, aplicar zoom e girar a página atual.
- Adicionar uma anotação de texto e exportar o PDF editado.
- Converter DOCX e planilhas para PDF. Depois de editar, o PDF pode ser exportado; no celular, o sistema abre o menu de compartilhamento.
- Converter todas as abas de uma pasta de trabalho, uma aba por página de início.

Os arquivos são processados no dispositivo; o visualizador carrega PDF.js de um CDN para mostrar páginas. O limite configurado é de 20 MB por arquivo; a conversão XLSX aceita até 5.000 linhas por aba e 50 MB descompactados. Planilhas ZIP64 e arquivos `.xls` antigos ainda não são compatíveis. A conversão preserva texto e tabelas, mas elementos avançados do Word e recursos visuais ou fórmulas do Excel podem não manter exatamente a formatação original.

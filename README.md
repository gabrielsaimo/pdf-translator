# 📚 PDF Learning - Aprenda Inglês Através de PDFs

Uma aplicação web moderna e intuitiva para aprender inglês através da leitura de PDFs, com tradução instantânea ao passar o mouse sobre palavras e frases.

![React](https://img.shields.io/badge/React-18.3-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue)
![Vite](https://img.shields.io/badge/Vite-7.2-purple)

## ✨ Funcionalidades

### 🎯 Principais Recursos

- **📄 Upload de PDF**: Arraste e solte ou selecione arquivos PDF em inglês
- **🔍 Tradução Instantânea**: Selecione qualquer palavra ou frase para ver a tradução em português
- **📚 Vocabulário Pessoal**: Salve automaticamente palavras traduzidas para revisar depois
- **⭐ Favoritos**: Marque suas palavras favoritas para estudo focado
- **🔊 Pronúncia**: Ouça a pronúncia correta de palavras em inglês
- **🌙 Modo Escuro**: Leitura confortável em qualquer ambiente
- **🔎 Zoom Ajustável**: Controle o tamanho do texto para melhor visualização
- **📊 Estatísticas**: Acompanhe seu progresso de aprendizado
- **💾 Exportação**: Exporte seu vocabulário para backup

### 🎨 Interface Intuitiva

- Design moderno e responsivo
- Navegação fácil entre páginas do PDF
- Barra lateral com vocabulário sempre acessível
- Tooltips elegantes com traduções
- Animações suaves e transições fluidas

## 🚀 Começando

### Pré-requisitos

- Node.js 18+ instalado
- npm ou yarn

### Instalação

```bash
# As dependências já foram instaladas!
# O projeto está pronto para uso

# Para iniciar o servidor de desenvolvimento
npm run dev
```

O aplicativo estará disponível em `http://localhost:5173/`

## 📖 Como Usar

1. **Upload do PDF**
   - Arraste e solte seu arquivo PDF em inglês na área de upload
   - Ou clique para selecionar o arquivo do seu computador

2. **Leitura e Tradução**
   - Navegue pelo PDF usando os botões de página
   - Selecione qualquer palavra ou frase com o mouse
   - Um tooltip aparecerá automaticamente com a tradução

3. **Salvar Vocabulário**
   - Clique em "Salvar" no tooltip para adicionar ao seu vocabulário
   - Acesse o painel de vocabulário clicando em "📚 Vocabulário"

4. **Gerenciar Vocabulário**
   - Busque palavras específicas
   - Filtre por todas, favoritas ou recentes
   - Ouça a pronúncia clicando no ícone 🔊
   - Marque favoritas com ⭐
   - Exporte seu vocabulário completo

5. **Personalizar Visualização**
   - Use os botões ➕/➖ para ajustar o zoom
   - Ative o modo escuro com 🌙
   - Navegue entre páginas com ◀️/▶️

## 🛠️ Tecnologias Utilizadas

### Frontend
- **React 18** - Biblioteca UI
- **TypeScript** - Tipagem estática
- **Vite** - Build tool ultra-rápida
- **Styled Components** - CSS-in-JS

### Bibliotecas Principais
- **react-pdf** - Renderização de PDFs
- **pdfjs-dist** - Parser de PDF
- **axios** - Cliente HTTP

### Serviços
- **MyMemory Translation API** - Tradução gratuita inglês-português
- **Web Speech API** - Síntese de voz para pronúncia
- **LocalStorage** - Persistência de dados do vocabulário

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── PDFUploader/         # Componente de upload
│   ├── PDFViewer/           # Visualizador de PDF
│   ├── TranslationTooltip/  # Tooltip de tradução
│   └── VocabularyPanel/     # Painel de vocabulário
├── hooks/
│   └── useTextSelection.ts  # Hook para seleção de texto
├── services/
│   ├── translationService.ts    # Serviço de tradução
│   └── vocabularyService.ts     # Gerenciamento de vocabulário
├── types/
│   └── index.ts             # Tipos TypeScript
└── styles/
    └── GlobalStyles.ts      # Estilos globais
```

## 🎯 Funcionalidades Técnicas

### Seleção de Texto Inteligente
- Detecção automática de seleção de texto
- Posicionamento dinâmico do tooltip
- Suporte a touch para dispositivos móveis

### Cache de Traduções
- Sistema de cache para traduções já feitas
- Reduz chamadas à API
- Melhora performance e velocidade

### Persistência de Dados
- Vocabulário salvo no LocalStorage
- Dados mantidos entre sessões
- Sistema de backup e exportação

### Acessibilidade
- Suporte a teclado
- Leitura de tela otimizada
- Alto contraste no modo escuro

## 🔧 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview da build
npm run preview

# Lint
npm run lint
```

## 💡 Dicas de Uso

1. **Para melhor aprendizado:**
   - Leia textos do seu nível de inglês
   - Revise regularmente o vocabulário salvo
   - Use a função de pronúncia para praticar

2. **Para melhor performance:**
   - PDFs menores (< 10MB) carregam mais rápido
   - Use o cache - palavras repetidas traduzem instantaneamente

3. **Para estudos organizados:**
   - Exporte seu vocabulário periodicamente
   - Use favoritos para palavras importantes
   - Acompanhe as estatísticas de progresso

## 🌟 Diferenciais

Este projeto se destaca por:

- ✅ **Interface Moderna**: Design profissional e intuitivo
- ✅ **Performance**: Renderização otimizada de PDFs
- ✅ **Offline-First**: Vocabulário salvo localmente
- ✅ **Gratuito**: Usa APIs gratuitas de tradução
- ✅ **Privacidade**: Seus PDFs nunca são enviados a servidores
- ✅ **Personalizável**: Modo escuro, zoom, e mais
- ✅ **Completo**: Todas as funcionalidades que você precisa

## 🔒 Privacidade

- Todos os PDFs são processados localmente no seu navegador
- Nenhum arquivo é enviado para servidores externos
- Apenas o texto selecionado é enviado para tradução
- Seu vocabulário fica salvo apenas no seu computador

## 🤝 Contribuindo

Sugestões e melhorias são bem-vindas! Este é um projeto educacional focado em proporcionar a melhor experiência de aprendizado de inglês.

## 📄 Licença

Este projeto é open source e está disponível sob a licença MIT.

## 🎓 Sobre

Desenvolvido com ❤️ para estudantes de inglês que querem aprender de forma mais eficiente através da leitura.

---

**Comece agora sua jornada de aprendizado de inglês! 🚀**
```

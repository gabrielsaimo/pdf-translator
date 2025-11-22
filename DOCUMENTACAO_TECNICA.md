# 🔧 Documentação Técnica - PDF Learning

## 📋 Índice
- [Visão Geral](#visão-geral)
- [Arquitetura](#arquitetura)
- [Componentes](#componentes)
- [Serviços](#serviços)
- [Hooks](#hooks)
- [Fluxo de Dados](#fluxo-de-dados)
- [APIs Utilizadas](#apis-utilizadas)
- [Performance](#performance)

---

## 🎯 Visão Geral

Aplicação React + TypeScript para aprendizado de inglês através de leitura de PDFs com tradução instantânea.

### Stack Tecnológico
- **React 18.3** - UI Library
- **TypeScript 5.6** - Type Safety
- **Vite 7.2** - Build Tool
- **Styled Components** - CSS-in-JS
- **react-pdf** - PDF Rendering
- **pdfjs-dist** - PDF Parser
- **Axios** - HTTP Client

---

## 🏗️ Arquitetura

### Estrutura de Pastas
```
src/
├── components/           # Componentes React
│   ├── PDFUploader/     # Upload de arquivos
│   ├── PDFViewer/       # Visualização de PDF
│   ├── TranslationTooltip/  # Tooltip de tradução
│   └── VocabularyPanel/     # Painel de vocabulário
├── hooks/               # Custom React Hooks
│   └── useTextSelection.ts
├── services/            # Lógica de negócio
│   ├── translationService.ts
│   └── vocabularyService.ts
├── types/               # TypeScript Types
│   └── index.ts
└── styles/              # Estilos globais
    └── GlobalStyles.ts
```

### Padrões de Design
- **Component Pattern**: Componentes reutilizáveis e isolados
- **Service Pattern**: Lógica de negócio separada da UI
- **Hook Pattern**: Lógica reutilizável com React Hooks
- **Styled Components**: CSS-in-JS com TypeScript

---

## 🧩 Componentes

### 1. PDFUploader
**Responsabilidade**: Interface de upload de PDF

**Props**:
```typescript
interface PDFUploaderProps {
  onFileSelect: (file: File) => void;
}
```

**Funcionalidades**:
- Drag and drop
- File input click
- Validação de tipo de arquivo
- UI responsiva

**Estado Local**:
- `isDragging`: boolean - Estado de drag

---

### 2. PDFViewer
**Responsabilidade**: Renderização e controle do PDF

**Props**:
```typescript
interface PDFViewerProps {
  file: File;
  onClose: () => void;
}
```

**Funcionalidades**:
- Renderização de PDF com react-pdf
- Navegação entre páginas
- Controle de zoom (0.5x a 2x)
- Modo escuro/claro
- Sidebar de vocabulário

**Estado Local**:
- `numPages`: number - Total de páginas
- `currentPage`: number - Página atual
- `zoom`: number - Nível de zoom
- `darkMode`: boolean - Modo escuro ativo
- `sidebarOpen`: boolean - Sidebar aberta

**Integrações**:
- useTextSelection hook
- TranslationTooltip component
- VocabularyPanel component

---

### 3. TranslationTooltip
**Responsabilidade**: Exibir tradução em tooltip

**Props**:
```typescript
interface TranslationTooltipProps {
  text: string;
  position: TooltipPosition;
  onClose: () => void;
  darkMode: boolean;
}
```

**Funcionalidades**:
- Tradução automática ao montar
- Salvar no vocabulário
- Síntese de voz (pronúncia)
- Posicionamento dinâmico

**Estado Local**:
- `translation`: string - Texto traduzido
- `loading`: boolean - Estado de carregamento
- `error`: string - Mensagem de erro
- `saved`: boolean - Feedback de salvamento

**Efeitos**:
```typescript
useEffect(() => {
  // Busca tradução ao montar
  fetchTranslation();
}, [text]);
```

---

### 4. VocabularyPanel
**Responsabilidade**: Gerenciar vocabulário pessoal

**Props**:
```typescript
interface VocabularyPanelProps {
  darkMode: boolean;
}
```

**Funcionalidades**:
- Lista de palavras salvas
- Busca por texto
- Filtros (All, Favorites, Recent)
- Ações (Favorite, Delete, Speak)
- Estatísticas
- Exportação

**Estado Local**:
- `vocabulary`: VocabularyItem[] - Lista de palavras
- `searchTerm`: string - Termo de busca
- `filter`: FilterType - Filtro ativo

**Atualização**:
```typescript
useEffect(() => {
  // Atualiza a cada 2 segundos
  const interval = setInterval(loadVocabulary, 2000);
  return () => clearInterval(interval);
}, []);
```

---

## 🛠️ Serviços

### translationService.ts

#### translateText()
Traduz texto usando MyMemory API

```typescript
const translateText = async (
  text: string,
  sourceLang: string = 'en',
  targetLang: string = 'pt'
): Promise<TranslationResponse>
```

**Funcionamento**:
1. Faz requisição GET para MyMemory API
2. Retorna tradução ou mensagem de erro
3. Trata erros gracefully

#### translateWithCache()
Versão com cache da tradução

```typescript
const translateWithCache = async (
  text: string,
  sourceLang: string = 'en',
  targetLang: string = 'pt'
): Promise<TranslationResponse>
```

**Cache**:
- `Map<string, TranslationResponse>`
- Key: `${text}-${sourceLang}-${targetLang}`
- Persiste apenas em memória (sessão)

---

### vocabularyService.ts

#### saveVocabularyItem()
Salva palavra no vocabulário

```typescript
const saveVocabularyItem = (
  item: Omit<VocabularyItem, 'id'>
): VocabularyItem
```

**Lógica**:
1. Verifica se palavra já existe
2. Se existe: incrementa `timesViewed`, atualiza `lastViewed`
3. Se não: cria novo item com ID único
4. Salva no LocalStorage

#### getVocabulary()
Recupera vocabulário do LocalStorage

```typescript
const getVocabulary = (): VocabularyItem[]
```

**Conversões**:
- Converte strings de data em objetos Date
- Trata erros de parse JSON

#### toggleFavorite()
Alterna status de favorito

```typescript
const toggleFavorite = (id: string): void
```

#### deleteVocabularyItem()
Remove palavra do vocabulário

```typescript
const deleteVocabularyItem = (id: string): void
```

#### exportVocabulary()
Exporta vocabulário como JSON

```typescript
const exportVocabulary = (): string
```

---

## 🎣 Hooks

### useTextSelection

**Responsabilidade**: Detectar seleção de texto

**Retorno**:
```typescript
interface UseTextSelectionReturn {
  selectedText: string;
  tooltipPosition: TooltipPosition | null;
  clearSelection: () => void;
}
```

**Eventos Monitorados**:
- `mouseup` - Desktop
- `touchend` - Mobile

**Funcionamento**:
1. Listener detecta fim de seleção
2. Obtém texto selecionado via `window.getSelection()`
3. Calcula posição do tooltip baseado no range
4. Limpa seleção ao clicar fora

---

## 🔄 Fluxo de Dados

### 1. Upload de PDF
```
User selects file
    ↓
PDFUploader validates
    ↓
App receives File object
    ↓
PDFViewer renders document
```

### 2. Tradução
```
User selects text
    ↓
useTextSelection detects
    ↓
TranslationTooltip mounts
    ↓
translateWithCache() called
    ↓
Check cache → If exists, return
              If not, API call
    ↓
Display translation
```

### 3. Salvar Vocabulário
```
User clicks "Salvar"
    ↓
saveVocabularyItem() called
    ↓
Check if word exists
    ↓
Update or create entry
    ↓
Save to LocalStorage
    ↓
VocabularyPanel refreshes
```

---

## 🌐 APIs Utilizadas

### MyMemory Translation API

**Endpoint**: `https://api.mymemory.translated.net/get`

**Parâmetros**:
- `q`: Texto a traduzir
- `langpair`: Par de idiomas (ex: `en|pt`)

**Limites**:
- 1000 requisições/dia (sem autenticação)
- 10000 caracteres por requisição

**Exemplo**:
```
GET https://api.mymemory.translated.net/get?q=hello&langpair=en|pt

Response:
{
  "responseData": {
    "translatedText": "olá"
  }
}
```

### Web Speech API

**Usado para**: Síntese de voz (pronúncia)

**Código**:
```typescript
const utterance = new SpeechSynthesisUtterance(text);
utterance.lang = 'en-US';
window.speechSynthesis.speak(utterance);
```

**Suporte**: Nativo em navegadores modernos

---

## ⚡ Performance

### Otimizações Implementadas

#### 1. Cache de Traduções
```typescript
const translationCache = new Map<string, TranslationResponse>();
```
- Evita requisições repetidas
- Resposta instantânea para palavras já traduzidas

#### 2. Debounce em Busca
Pode ser implementado para busca no vocabulário:
```typescript
const debouncedSearch = useMemo(
  () => debounce(searchFunction, 300),
  []
);
```

#### 3. Lazy Loading
Componentes carregados apenas quando necessários

#### 4. Memoization
```typescript
const filteredVocabulary = useMemo(() => {
  return vocabulary.filter(/* ... */);
}, [vocabulary, searchTerm, filter]);
```

#### 5. Virtualização (Futuro)
Para listas muito grandes de vocabulário:
```typescript
import { FixedSizeList } from 'react-window';
```

### Métricas de Performance

**Lighthouse Scores (esperado)**:
- Performance: 90+
- Accessibility: 95+
- Best Practices: 90+
- SEO: 90+

**Tamanho do Bundle**:
- JavaScript: ~200-300KB (gzipped)
- CSS: ~10-20KB (gzipped)

---

## 🔒 Segurança

### Considerações

1. **Dados Locais**: Vocabulário armazenado apenas no LocalStorage do usuário
2. **Sem Backend**: PDFs não são enviados para servidores
3. **API Pública**: MyMemory API não requer autenticação
4. **XSS Protection**: React sanitiza outputs automaticamente
5. **File Validation**: Apenas PDFs são aceitos

### Melhorias Futuras

- CSP (Content Security Policy) headers
- Rate limiting para API calls
- Sanitização explícita de inputs
- HTTPS enforcement

---

## 🧪 Testes (Recomendado)

### Estrutura de Testes

```typescript
// Example test structure
describe('TranslationTooltip', () => {
  it('should fetch translation on mount', async () => {
    // Test implementation
  });

  it('should save to vocabulary', () => {
    // Test implementation
  });
});
```

### Ferramentas Sugeridas
- **Jest**: Test runner
- **React Testing Library**: Component testing
- **MSW**: API mocking

---

## 📝 Notas de Desenvolvimento

### TypeScript Strict Mode
Projeto usa TypeScript strict mode para máxima type safety:
```json
{
  "strict": true,
  "noUnusedLocals": true,
  "noUnusedParameters": true
}
```

### Styled Components
Todas as props são tipadas:
```typescript
export const Button = styled.button<{ darkMode: boolean }>`
  background: ${props => props.darkMode ? '#333' : '#fff'};
`;
```

### Environment Variables
Para adicionar variáveis de ambiente:
```bash
# .env
VITE_TRANSLATION_API_KEY=your_key_here
```

Acesso no código:
```typescript
const apiKey = import.meta.env.VITE_TRANSLATION_API_KEY;
```

---

## 🚀 Deploy

### Build para Produção
```bash
npm run build
```

### Preview Local
```bash
npm run preview
```

### Opções de Deploy
- **Vercel**: `vercel deploy`
- **Netlify**: `netlify deploy`
- **GitHub Pages**: Configure com GitHub Actions
- **Firebase**: `firebase deploy`

### Configuração de Build
```javascript
// vite.config.ts
export default defineConfig({
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'terser',
  },
});
```

---

## 🐛 Debugging

### Console Logs
Adicione logs estratégicos:
```typescript
console.log('Translation fetched:', translation);
```

### React DevTools
- Instale extensão React Developer Tools
- Inspecione componentes e props
- Analise performance com Profiler

### Network Tab
- Monitore requisições de tradução
- Verifique cache hits/misses

---

## 📚 Recursos Adicionais

### Documentação
- [React Docs](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Styled Components](https://styled-components.com/)
- [react-pdf](https://github.com/wojtekmaj/react-pdf)

### Comunidade
- Stack Overflow para dúvidas
- GitHub Issues para bugs
- Discord/Slack para discussões

---

**Última atualização**: 21/11/2025

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import type { TooltipPosition } from '../../types';
import {
  ViewerContainer,
  Sidebar,
  MainContent,
  Toolbar,
  ToolbarGroup,
  ToolbarButton,
  PageInfo,
  PDFContainer,
  PDFWrapper,
  LoadingContainer,
  ZoomControl,
  ZoomValue,
} from './styles';
import TranslationTooltip from '../TranslationTooltip/index';
import VocabularyPanel from '../VocabularyPanel/index';

// Configurar worker do PDF.js
pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

interface PDFViewerProps {
  file: File;
  onClose: () => void;
}

const PDFViewer: React.FC<PDFViewerProps> = ({ file, onClose }) => {
  const [numPages, setNumPages] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [zoom, setZoom] = useState<number>(1);
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [hoveredText, setHoveredText] = useState<string>('');
  const [selectedText, setSelectedText] = useState<string>('');
  const [tooltipPosition, setTooltipPosition] = useState<TooltipPosition | null>(null);
  const pdfContainerRef = useRef<HTMLDivElement>(null);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
  };

  const goToPreviousPage = () => {
    setCurrentPage(prev => Math.max(prev - 1, 1));
  };

  const goToNextPage = () => {
    setCurrentPage(prev => Math.min(prev + 1, numPages));
  };

  const zoomIn = () => {
    setZoom(prev => Math.min(prev + 0.1, 2));
  };

  const zoomOut = () => {
    setZoom(prev => Math.max(prev - 0.1, 0.5));
  };

  const resetZoom = () => {
    setZoom(1);
  };

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  const toggleSidebar = () => {
    setSidebarOpen(prev => !prev);
  };

  // Memoizar opções do PDF para evitar recarregamentos
  const pdfOptions = useMemo(() => ({
    cMapUrl: `https://unpkg.com/pdfjs-dist@${pdfjs.version}/cmaps/`,
    cMapPacked: true,
    standardFontDataUrl: `https://unpkg.com/pdfjs-dist@${pdfjs.version}/standard_fonts/`,
  }), []);

  // Função para extrair palavra sob o cursor
  const getWordAtPoint = (x: number, y: number): { word: string; rect: DOMRect } | null => {
    const elements = document.elementsFromPoint(x, y);
    const textSpan = elements.find(el => 
      el.classList.contains('react-pdf__Page__textContent') || 
      el.closest('.react-pdf__Page__textContent')
    );

    if (!textSpan) return null;

    // Se for um span de texto do PDF
    const span = textSpan.tagName === 'SPAN' ? textSpan : textSpan.querySelector('span');
    if (!span) return null;

    const text = span.textContent?.trim();
    if (!text || text.length === 0) return null;

    // Extrair palavra individual se houver espaços
    const words = text.split(/\s+/);
    if (words.length === 1) {
      return { word: text, rect: span.getBoundingClientRect() };
    }

    // Se houver múltiplas palavras, tentar identificar qual está sob o cursor
    const range = document.caretRangeFromPoint(x, y);
    if (range && range.startContainer.nodeType === Node.TEXT_NODE) {
      const textContent = range.startContainer.textContent || '';
      const offset = range.startOffset;
      
      // Encontrar início e fim da palavra
      let start = offset;
      let end = offset;
      
      while (start > 0 && !/\s/.test(textContent[start - 1])) start--;
      while (end < textContent.length && !/\s/.test(textContent[end])) end++;
      
      const word = textContent.substring(start, end).trim();
      if (word.length > 0) {
        return { word, rect: span.getBoundingClientRect() };
      }
    }

    return { word: text, rect: span.getBoundingClientRect() };
  };

  // Handler para seleção de texto
  const handleTextSelection = () => {
    setTimeout(() => {
      const selection = window.getSelection();
      const text = selection?.toString().trim();

      if (text && text.length > 0) {
        // Limpar pontuação
        const cleanText = text.replace(/[.,;:!?()[\]{}"""'']/g, '').trim();
        
        if (cleanText.length > 1) {
          const range = selection?.getRangeAt(0);
          const rect = range?.getBoundingClientRect();

          if (rect) {
            setSelectedText(cleanText);
            setHoveredText(''); // Limpar hover quando há seleção
            setTooltipPosition({
              x: rect.left + rect.width / 2,
              y: rect.top - 10,
            });
          }
        }
      }
    }, 10);
  };

  // Handler para hover (só funciona quando não há seleção)
  const handleMouseMove = (e: MouseEvent) => {
    // Se há texto selecionado, não fazer hover
    if (selectedText) return;

    // Limpar timeout anterior
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }

    // Pequeno delay para evitar muitas chamadas
    hoverTimeoutRef.current = setTimeout(() => {
      const result = getWordAtPoint(e.clientX, e.clientY);
      
      if (result && result.word.length > 1) {
        // Limpar pontuação
        const cleanWord = result.word.replace(/[.,;:!?()[\]{}"""'']/g, '').trim();
        
        if (cleanWord.length > 1 && cleanWord !== hoveredText) {
          setHoveredText(cleanWord);
          setTooltipPosition({
            x: result.rect.left + result.rect.width / 2,
            y: result.rect.top - 10,
          });
        }
      } else if (!e.target || !(e.target as HTMLElement).closest('.translation-tooltip')) {
        // Limpar se não estiver sobre texto ou tooltip
        setHoveredText('');
        setTooltipPosition(null);
      }
    }, 150); // Delay de 150ms
  };

  const clearTooltip = () => {
    setHoveredText('');
    setSelectedText('');
    setTooltipPosition(null);
    
    // Limpar seleção do navegador
    const selection = window.getSelection();
    if (selection) {
      selection.removeAllRanges();
    }
  };

  // Adicionar event listeners
  useEffect(() => {
    const container = pdfContainerRef.current;
    if (!container) return;

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseup', handleTextSelection);
    container.addEventListener('touchend', handleTextSelection);

    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseup', handleTextSelection);
      container.removeEventListener('touchend', handleTextSelection);
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
    };
  }, [hoveredText, selectedText]); // Dependências necessárias

  return (
    <ViewerContainer $darkMode={darkMode}>
      <Sidebar $isOpen={sidebarOpen} $darkMode={darkMode}>
        <VocabularyPanel $darkMode={darkMode} />
      </Sidebar>

      <MainContent>
        <Toolbar $darkMode={darkMode}>
          <ToolbarGroup>
            <ToolbarButton $darkMode={darkMode} onClick={onClose}>
              ⬅️ Voltar
            </ToolbarButton>
            <ToolbarButton 
              $darkMode={darkMode} 
              $active={sidebarOpen}
              onClick={toggleSidebar}
            >
              📚 Vocabulário
            </ToolbarButton>
          </ToolbarGroup>

          <ToolbarGroup>
            <ToolbarButton
              $darkMode={darkMode}
              onClick={goToPreviousPage}
              disabled={currentPage <= 1}
            >
              ◀️
            </ToolbarButton>
            <PageInfo $darkMode={darkMode}>
              Página {currentPage} de {numPages}
            </PageInfo>
            <ToolbarButton
              $darkMode={darkMode}
              onClick={goToNextPage}
              disabled={currentPage >= numPages}
            >
              ▶️
            </ToolbarButton>
          </ToolbarGroup>

          <ToolbarGroup>
            <ZoomControl $darkMode={darkMode}>
              <ToolbarButton $darkMode={darkMode} onClick={zoomOut}>
                ➖
              </ToolbarButton>
              <ZoomValue>{Math.round(zoom * 100)}%</ZoomValue>
              <ToolbarButton $darkMode={darkMode} onClick={zoomIn}>
                ➕
              </ToolbarButton>
              <ToolbarButton $darkMode={darkMode} onClick={resetZoom}>
                🔄
              </ToolbarButton>
            </ZoomControl>
            <ToolbarButton 
              $darkMode={darkMode} 
              $active={darkMode}
              onClick={toggleDarkMode}
            >
              {darkMode ? '☀️' : '🌙'}
            </ToolbarButton>
          </ToolbarGroup>
        </Toolbar>

        <PDFContainer ref={pdfContainerRef}>
          <PDFWrapper $zoom={zoom}>
            <Document
              file={file}
              onLoadSuccess={onDocumentLoadSuccess}
              loading={
                <LoadingContainer>
                  Carregando PDF...
                </LoadingContainer>
              }
              options={pdfOptions}
            >
              <Page
                pageNumber={currentPage}
                renderTextLayer={true}
                renderAnnotationLayer={false}
                scale={1.5}
              />
            </Document>
          </PDFWrapper>
        </PDFContainer>
      </MainContent>

      {(selectedText || hoveredText) && tooltipPosition && (
        <TranslationTooltip
          text={selectedText || hoveredText}
          position={tooltipPosition}
          onClose={clearTooltip}
          $darkMode={darkMode}
        />
      )}
    </ViewerContainer>
  );
};

export default PDFViewer;

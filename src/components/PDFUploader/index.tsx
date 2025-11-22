import React, { useRef, useState } from 'react';
import {
  Container,
  Content,
  Header,
  Logo,
  Title,
  Subtitle,
  UploadBox,
  UploadIcon,
  UploadText,
  UploadSubtext,
  BrowseButton,
  HiddenInput,
  Features,
  Feature,
  FeatureIcon,
  FeatureText,
  QuickStats,
  StatBox,
  StatNumber,
  StatLabel,
  HowItWorks,
  HowItWorksTitle,
  Steps,
  Step,
  StepNumber,
  StepContent,
  StepTitle,
  StepDescription,
} from './styles';

interface PDFUploaderProps {
  onFileSelect: (file: File) => void;
}

const PDFUploader: React.FC<PDFUploaderProps> = ({ onFileSelect }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      onFileSelect(file);
    }
  };

  const handleDragOver = (event: React.DragEvent) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (event: React.DragEvent) => {
    event.preventDefault();
    setIsDragging(false);

    const file = event.dataTransfer.files[0];
    if (file && file.type === 'application/pdf') {
      onFileSelect(file);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <Container>
      <Content>
        <Header>
          <Logo>📖</Logo>
          <Title>PDF English Learning</Title>
          <Subtitle>Aprenda inglês de forma inteligente com PDFs</Subtitle>
        </Header>

        <UploadBox
          $isDragging={isDragging}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={handleClick}
        >
          <UploadIcon $isDragging={isDragging}>
            {isDragging ? '🎯' : '📄'}
          </UploadIcon>
          <UploadText>
            {isDragging ? 'Solte o PDF aqui!' : 'Arraste seu PDF aqui'}
          </UploadText>
          <UploadSubtext>ou clique para selecionar</UploadSubtext>
          <BrowseButton onClick={(e) => { e.stopPropagation(); handleClick(); }}>
            Escolher Arquivo
          </BrowseButton>
          <HiddenInput
            ref={fileInputRef}
            type="file"
            accept="application/pdf"
            onChange={handleFileChange}
          />
        </UploadBox>

        <Features>
          <Feature>
            <FeatureIcon>✨</FeatureIcon>
            <FeatureText>Tradução Instantânea</FeatureText>
          </Feature>
          <Feature>
            <FeatureIcon>🎯</FeatureIcon>
            <FeatureText>Hover & Seleção</FeatureText>
          </Feature>
          <Feature>
            <FeatureIcon>📚</FeatureIcon>
            <FeatureText>Vocabulário Inteligente</FeatureText>
          </Feature>
          <Feature>
            <FeatureIcon>🔊</FeatureIcon>
            <FeatureText>Pronúncia Audio</FeatureText>
          </Feature>
          <Feature>
            <FeatureIcon>💾</FeatureIcon>
            <FeatureText>Progresso Salvo</FeatureText>
          </Feature>
          <Feature>
            <FeatureIcon>📊</FeatureIcon>
            <FeatureText>Estatísticas</FeatureText>
          </Feature>
        </Features>

        <QuickStats>
          <StatBox>
            <StatNumber>∞</StatNumber>
            <StatLabel>PDFs Ilimitados</StatLabel>
          </StatBox>
          <StatBox>
            <StatNumber>100%</StatNumber>
            <StatLabel>Gratuito</StatLabel>
          </StatBox>
          <StatBox>
            <StatNumber>∞</StatNumber>
            <StatLabel>Palavras para Aprender</StatLabel>
          </StatBox>
        </QuickStats>

        <HowItWorks>
          <HowItWorksTitle>🚀 Como Funciona</HowItWorksTitle>
          <Steps>
            <Step>
              <StepNumber>1</StepNumber>
              <StepContent>
                <StepTitle>Faça Upload do seu PDF</StepTitle>
                <StepDescription>
                  Arraste e solte ou clique para selecionar qualquer PDF em inglês
                </StepDescription>
              </StepContent>
            </Step>
            <Step>
              <StepNumber>2</StepNumber>
              <StepContent>
                <StepTitle>Leia e Aprenda</StepTitle>
                <StepDescription>
                  Passe o mouse sobre palavras ou selecione frases para tradução instantânea
                </StepDescription>
              </StepContent>
            </Step>
            <Step>
              <StepNumber>3</StepNumber>
              <StepContent>
                <StepTitle>Construa seu Vocabulário</StepTitle>
                <StepDescription>
                  Salve palavras importantes e pratique com flashcards inteligentes
                </StepDescription>
              </StepContent>
            </Step>
            <Step>
              <StepNumber>4</StepNumber>
              <StepContent>
                <StepTitle>Acompanhe seu Progresso</StepTitle>
                <StepDescription>
                  Veja estatísticas detalhadas e mantenha sua sequência de estudos
                </StepDescription>
              </StepContent>
            </Step>
          </Steps>
        </HowItWorks>
      </Content>
    </Container>
  );
};

export default PDFUploader;

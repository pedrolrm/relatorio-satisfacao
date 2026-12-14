# Tutorial — Como Rodar o Sistema e Baixar o Relatório em PDF

Este guia explica passo a passo como baixar o projeto, instalar as dependências, iniciar o sistema e gerar o arquivo `relatorio.pdf`.

---

## Pré-requisitos

Antes de começar, verifique se você tem instalado na sua máquina:

- **Git**
- **Node.js** (versão LTS recomendada, ex.: v20 ou v22+) e **npm**

---

## 1. Clonar o repositório

Abra o terminal na pasta onde deseja salvar o projeto e execute:

```bash
git clone https://github.com/pedrolrm/relatorio-satisfacao.git
cd relatorio-satisfacao
```

---

## 2. Instalar as dependências

O projeto é dividido em duas pastas: `front` (interface web) e `back` (API que gera o PDF). Instale as dependências de cada uma.

### Frontend (`front`)

```bash
cd front
npm install
cd ..
```

### Backend (`back`)

```bash
cd back
npm install
cd ..
```

> **Observação:** A instalação do `back` baixa o Chromium (via Puppeteer) automaticamente para conseguir gerar o PDF. Isso pode levar alguns instantes.

---

## 3. Rodar o sistema

Para gerar o PDF, **o frontend e o backend precisam estar rodando ao mesmo tempo**. Abra **dois terminais** na pasta raiz (`relatorio-satisfacao`):

### Terminal 1 — Iniciar o Frontend

```bash
cd front
npm run dev
```

O frontend ficará disponível em `http://localhost:3000`.  
Você pode visualizar o relatório no navegador acessando `http://localhost:3000/home`.

### Terminal 2 — Iniciar o Backend

```bash
cd back
npm run start:dev
```

O backend ficará disponível em `http://localhost:3001`.

---

## 4. Baixar o relatório em PDF

Com o frontend (`localhost:3000`) e o backend (`localhost:3001`) rodando, escolha uma das formas abaixo para baixar o PDF:

### Opção A — Pelo navegador (mais simples)

Abra o endereço abaixo no seu navegador:

```text
http://localhost:3001/pdf/gerar
```

O download do arquivo `relatorio.pdf` começará automaticamente.

### Opção B — Pelo terminal

- **Windows (PowerShell):**

  ```powershell
  Invoke-WebRequest -Uri http://localhost:3001/pdf/gerar -OutFile relatorio.pdf
  ```

- **Linux / macOS / Git Bash:**

  ```bash
  curl -L http://localhost:3001/pdf/gerar -o relatorio.pdf
  ```

> **Dica:** Sempre que o PDF é gerado, uma cópia também é salva automaticamente dentro da pasta `back/relatorio.pdf`.

---

## Problemas comuns

- **Erro de conexão ao gerar o PDF:** verifique se os dois terminais (`front` na porta `3000` e `back` na porta `3001`) estão rodando sem erros.
- **Erro do Puppeteer/Chromium no Linux:** se o navegador headless não abrir por falta de bibliotecas do sistema, instale as dependências do Chromium na sua distribuição ou rode `npx puppeteer browsers install chrome` dentro da pasta `back`.

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import * as XLSX from "xlsx";

const parseNucleos = (value: unknown): string[] => {
  if (typeof value !== "string") return [];
  return value
    .split(",")
    .map((n) => n.trim())
    .filter(Boolean);
};

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [nucleos, setNucleos] = useState<string[]>([]);
  const [selectedNucleo, setSelectedNucleo] = useState("Todos");
  const [mes, setMes] = useState("");
  const [ano, setAno] = useState("");
  const [headerImage, setHeaderImage] = useState<string>("");
  const [prompt, setPrompt] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Guardamos o JSON extraído para facilitar a filtragem
  const [excelData, setExcelData] = useState<any[]>([]);
  const router = useRouter();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      
      const reader = new FileReader();
      reader.onload = (event) => {
        const data = new Uint8Array(event.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: "array" });
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];
        const json = XLSX.utils.sheet_to_json(worksheet);
        
        setExcelData(json);
        
        // Extrair núcleos únicos (suportando membros multinúcleo separados por vírgula)
        const nucleosSet = new Set<string>();
        json.forEach((row: any) => {
          parseNucleos(row["Qual seu núcleo?"]).forEach((n) => nucleosSet.add(n));
        });
        setNucleos(Array.from(nucleosSet).sort());
        setSelectedNucleo("Todos");
      };
      reader.readAsArrayBuffer(selectedFile);
    }
  };

  const handleHeaderImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedImage = e.target.files?.[0];
    if (!selectedImage) {
      setHeaderImage("");
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      if (typeof event.target?.result === "string") {
        setHeaderImage(event.target.result);
      }
    };
    reader.readAsDataURL(selectedImage);
  };

  const generatePromptAndProcess = async () => {
    if (!file) return alert("Selecione um arquivo primeiro!");
    setIsProcessing(true);

    try {
      // 1. Filtrar os dados pelo núcleo selecionado
      let filteredData = excelData;
      if (selectedNucleo !== "Todos") {
        filteredData = excelData.filter((row) =>
          parseNucleos(row["Qual seu núcleo?"]).includes(selectedNucleo)
        );
      }
      
      const dataStr = JSON.stringify(filteredData, null, 2);

      // 2. Gerar o prompt
      const generatedPrompt = `Você é um analista de dados. Eu tenho os resultados de uma pesquisa de satisfação em formato JSON. 
Preciso que você analise as respostas e gere um relatório em formato JSON estruturado, focado apenas nas análises textuais.
O formato exato de saída DEVE ser um objeto JSON válido, sem nenhum outro texto antes ou depois (não use blocos de código Markdown).
A estrutura deve seguir o formato abaixo:

{
  "secoes": [
    {
      "numero": "01",
      "perguntas": [
        {
          "id": "identificador_da_pergunta_aqui",
          "label": "A pergunta exata do formulário",
          "analise": "O texto analítico resumindo as respostas para esta pergunta.",
          "citacoes": [
            {
              "texto": "RESERVADO APENAS PARA OUTLIERS NEGATIVOS. Coloque a resposta exata. NUNCA coloque aspas no início ou no fim da frase (o sistema já coloca automaticamente).",
              "autor": "O nome e o primeiro sobrenome do autor da citação (ex: 'Pedro Sá'). NUNCA USE PARÊNTESES."
            }
          ] // O campo citacoes é um ARRAY. Inclua TODAS as respostas textuais negativas relevantes aqui. SE FOR PERGUNTA NUMÉRICA OU NÃO HOUVER RECLAMAÇÃO, REMOVA ESTE CAMPO (ou mande um array vazio).
        }
      ]
    }
  ]
}

IMPORTANTE SOBRE AS ANÁLISES E NOMES:
Se existirem outliers (respostas que se destacam muito, seja positivamente ou negativamente) nos dados quantitativos ou textuais, você DEVE OBRIGATORIAMENTE identificá-los citando o nome da pessoa no texto da análise. 
- Para encontrar o nome da pessoa, olhe a coluna "Qual seu nome completo?".
- Todos que ficarem muito abaixo ou muito acima da média, especialmente no sentido ruim da pergunta, DEVEM ser citados no texto da análise com NOME E PRIMEIRO SOBRENOME (exemplo: "Pedro Sá demonstrou grande insatisfação avaliando com nota 2...").
- Os nomes devem ser escritos DE FORMA FLUIDA NA FRASE. NUNCA coloque os nomes entre parênteses ao final da frase (Exemplo ERRADO: "Alguns detrataram a experiência (Pedro Sá, Maria Silva)". Exemplo CORRETO: "Pedro Sá e Maria Silva detrataram a experiência").
- REGRA DE CITAÇÃO OBRIGATÓRIA: Se o nome de uma pessoa aparecer no texto da sua "analise", OBRIGATORIAMENTE você DEVE criar um objeto para ela no array "citacoes" contendo a fala exata. É ESTRITAMENTE PROIBIDO mencionar alguém no texto e omitir a sua citação no array. Se você citou 5 pessoas no texto, o array DEVE ter 5 objetos.
- O objetivo é que a diretoria possa ter uma atenção maior a esses casos específicos. 
- ATENÇÃO SOBRE CITAÇÕES: As perguntas numéricas/quantitativas NUNCA devem ter o campo "citacoes". O array "citacoes" SÓ DEVE SER USADO para destacar outliers negativos (feedbacks ruins ou reclamações reais) que vieram através de textos abertos. Você deve inserir no array TODAS as citações negativas daquela pergunta.
- REGRA DE OURO PARA NÃO QUEBRAR O JSON: Dentro de QUALQUER texto de análise ou citação, NUNCA utilize aspas duplas ("). Se precisar citar algo no meio do texto, utilize APENAS aspas simples ('). Exemplo correto: Fulano disse 'isso é ruim'. Exemplo ERRADO: Fulano disse "isso é ruim". Nunca envolva a frase inteira da citação em aspas, deixe o texto limpo.

Agrupe as colunas exatamente nestas 6 seções obrigatórias (com os respectivos IDs que você deve usar). VOCÊ DEVE INCLUIR TODAS AS PERGUNTAS LISTADAS ABAIXO:
1. Satisfação (IDs: q_satisfacao, q_valorizado, q_pensou_sair, q_prob_sair)
2. Crescimento Profissional (IDs: q_hab_tecnicas, q_hab_lideranca, q_aprendizado_carreira)
3. Carga e Estresse (IDs: q_carga_trabalho, q_equilibrio)
4. Engajamento (IDs: q_motivacao, q_freq_eventos, q_qtd_eventos)
5. Pertencimento (IDs: q_voz_ouvida, q_pertencimento)
6. Sugestão (Use IDs sequenciais como sug_1, sug_2, etc.)

IMPORTANTE SOBRE A SEÇÃO 6 (SUGESTÃO):
Nesta seção, o seu objetivo é extrair e listar TODOS os feedbacks textuais abertos relevantes (críticas construtivas, reclamações, ideias).
- Crie EXATAMENTE UM item no array "perguntas" PARA CADA COLUNA/PERGUNTA do formulário que teve respostas textuais. (NÃO crie múltiplos itens para a mesma pergunta!).
- O "id" deve ser gerado por você (sug_1, sug_2, etc.).
- O "label" DEVE SER O TEXTO EXATO DA PERGUNTA/COLUNA (ex: "Você tem alguma sugestão de melhoria?"). NUNCA repita o mesmo "label" em itens diferentes.
- A "analise" deve ser um parágrafo robusto que resume TODOS os diferentes temas e problemas abordados pelos membros naquela pergunta (Lembre-se de citar NOME E SOBRENOME de todos os envolvidos).
- Use o array "citacoes" para colar TODAS as falas exatas dos membros. NÃO omita nenhuma crítica ou sugestão construtiva! Se 10 pessoas reclamaram nessa pergunta, o array deve ter 10 citações.

Leia os dados abaixo e preencha as análises ('analise') de CADA UMA das perguntas acima de forma profissional e objetiva, resumindo o que os números e textos dizem:

DADOS DA PESQUISA (Núcleo: ${selectedNucleo}):
${dataStr.substring(0, 10000)}
...
${dataStr}
`;
      setPrompt(generatedPrompt);

      // 3. Salvar os dados brutos filtrados e metadados no localStorage para renderização no frontend!
      localStorage.setItem("raw_survey_data", JSON.stringify(filteredData));
      localStorage.setItem("report_nucleo", selectedNucleo);
      localStorage.setItem("report_mes", mes.trim());
      localStorage.setItem("report_ano", ano.trim());
      if (headerImage) {
        localStorage.setItem("report_header_image", headerImage);
      } else {
        localStorage.removeItem("report_header_image");
      }
      
    } catch (e: any) {
      alert("Erro: " + e.message);
    } finally {
      setIsProcessing(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(prompt);
    alert("Prompt copiado!");
  };

  const viewReport = () => {
    if (!aiResponse) return alert("Cole a resposta da IA primeiro!");
    
    // Limpeza de blocos markdown que a IA adora colocar
    let cleanedResponse = aiResponse.trim();
    cleanedResponse = cleanedResponse.replace(/^```json/i, '');
    cleanedResponse = cleanedResponse.replace(/^```/, '');
    cleanedResponse = cleanedResponse.replace(/```$/, '');
    cleanedResponse = cleanedResponse.trim();

    try {
      JSON.parse(cleanedResponse);
      localStorage.setItem("ai_report_data", cleanedResponse);
      localStorage.setItem("report_nucleo", selectedNucleo);
      localStorage.setItem("report_mes", mes.trim());
      localStorage.setItem("report_ano", ano.trim());
      if (headerImage) {
        localStorage.setItem("report_header_image", headerImage);
      } else {
        localStorage.removeItem("report_header_image");
      }
      router.push("/home");
    } catch (e) {
      alert("A resposta não é um JSON válido. Isso geralmente acontece se a IA colocou aspas duplas não escapadas no meio do texto. Tente trocar as aspas duplas internas por aspas simples no texto acima e tente novamente.");
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 py-10 px-4 font-sans">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-[#061a35]">Gerador de Relatório de Satisfação</h1>
          <p className="text-gray-500 mt-2">Faça upload da pesquisa para gerar a análise do CJR</p>
        </header>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          
          <div className="p-6 md:p-8 border-b border-gray-100">
            <h2 className="text-xl font-semibold mb-4 text-[#061c38] flex items-center gap-2">
              <span className="bg-[#17375e] text-white w-6 h-6 flex items-center justify-center rounded-full text-sm">1</span>
              Upload e Configuração
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Base de Dados (.xlsx)</label>
                <input 
                  type="file" 
                  accept=".xlsx, .xls, .csv" 
                  onChange={handleFileChange} 
                  className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-[#e0eaf5] file:text-[#17375e] hover:file:bg-[#c0d6df]" 
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Filtrar por Núcleo</label>
                <select 
                  disabled={!file}
                  value={selectedNucleo}
                  onChange={(e) => setSelectedNucleo(e.target.value)}
                  className="block w-full p-2 border border-gray-300 rounded-md bg-gray-50 disabled:opacity-50"
                >
                  <option value="Todos">Todos os núcleos</option>
                  {nucleos.map(n => <option key={n} value={n}>{n}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Mês do Relatório</label>
                <input
                  type="text"
                  value={mes}
                  onChange={(e) => setMes(e.target.value)}
                  placeholder="Ex: Dezembro"
                  className="block w-full p-2 border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-[#17375e]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Ano do Relatório</label>
                <input
                  type="text"
                  value={ano}
                  onChange={(e) => setAno(e.target.value)}
                  placeholder="Ex: 2026"
                  className="block w-full p-2 border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-[#17375e]"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Imagem do Header da Capa (opcional)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleHeaderImageChange}
                  className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-[#e0eaf5] file:text-[#17375e] hover:file:bg-[#c0d6df]"
                />
                <p className="mt-1 text-xs text-gray-500">
                  Se nenhuma imagem for selecionada, será usada a imagem padrão.
                </p>
              </div>
            </div>

            <button 
              onClick={generatePromptAndProcess}
              disabled={!file || isProcessing}
              className="w-full md:w-auto bg-[#17375e] hover:bg-[#061c38] text-white font-medium px-6 py-3 rounded-md transition-colors disabled:opacity-50"
            >
              {isProcessing ? "Processando gráficos e prompt..." : "Processar Base de Dados"}
            </button>
          </div>

          {prompt && (
            <div className="p-6 md:p-8 border-b border-gray-100 bg-gray-50">
              <h2 className="text-xl font-semibold mb-4 text-[#061c38] flex items-center gap-2">
                <span className="bg-[#17375e] text-white w-6 h-6 flex items-center justify-center rounded-full text-sm">2</span>
                Prompt Gerado
              </h2>
              <p className="text-sm text-gray-600 mb-3">Copie o texto abaixo e cole na sua IA de preferência (ex: ChatGPT). O script de gráficos já rodou automaticamente em segundo plano!</p>
              <textarea 
                readOnly 
                value={prompt} 
                className="w-full h-48 p-3 border border-gray-200 rounded-md text-sm font-mono mb-3 bg-white focus:outline-none"
              />
              <button 
                onClick={copyToClipboard}
                className="bg-[#4b6d91] hover:bg-[#17375e] text-white font-medium px-4 py-2 rounded-md transition-colors"
              >
                Copiar Prompt
              </button>
            </div>
          )}

          <div className="p-6 md:p-8">
            <h2 className="text-xl font-semibold mb-4 text-[#061c38] flex items-center gap-2">
              <span className="bg-[#17375e] text-white w-6 h-6 flex items-center justify-center rounded-full text-sm">3</span>
              Colar Resposta da IA
            </h2>
            <p className="text-sm text-gray-600 mb-3">Cole o JSON gerado pela IA no campo abaixo para visualizar o relatório.</p>
            <textarea 
              value={aiResponse} 
              onChange={(e) => setAiResponse(e.target.value)}
              placeholder='{"secoes": [...]}'
              className="w-full h-64 p-3 border border-gray-300 rounded-md text-sm font-mono mb-4 focus:outline-none focus:ring-2 focus:ring-[#17375e]"
            />
            
            <button 
              onClick={viewReport}
              disabled={!aiResponse}
              className="w-full bg-[#17375e] hover:bg-[#061a35] text-white px-6 py-4 rounded-md text-lg font-bold transition-colors disabled:opacity-50"
            >
              Visualizar Relatório Final
            </button>
          </div>
          
        </div>
      </div>
    </main>
  );
}

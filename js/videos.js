// ===================================================================
// ARQUIVO CENTRAL DE DADOS DOS VÍDEOS
// ===================================================================
// Este arquivo contém todas as informações sobre os vídeos de treinamento.
// Para adicionar, remover ou editar um vídeo, modifique o objeto abaixo.
//
// Lembre-se de:
// 1. Colocar seus arquivos de vídeo na pasta /videos/
// 2. Colocar suas imagens de miniatura (thumbnail) na pasta /images/
// 3. Atualizar as propriedades 'video' e 'thumbnail' com os caminhos corretos.
// ===================================================================

const videoDatabase = {
  "Configurações": [
    { 
      id: "conf_1", 
      title: "Configurando acessos", 
      video: "https://treinamento.asafsolucoes.com.br/videos/configuracoes/gestaoAcessos.mp4", 
      desc: "Aprenda a criar e configurar perfis de acesso e cadastrar novos usuários no sistema.", 
      cadastros: ["Perfis de Acesso"],
      thumbnail: 'images/thumbnails/conf_1.jpg', duration: '08:15', channel: 'Módulo Configurações' 
    },
    { 
      id: "conf_2", 
      title: "Quadro de horário e hora extra", 
      video: "https://treinamento.asafsolucoes.com.br/videos/configuracoes/horario.mp4", 
      desc: "Aprenda a criar um quadro de horário de funcionamento e como configurar as possibilidades de hora extra.", 
      cadastros: ["Pessoas", "Empresas"],
      thumbnail: 'images/thumbnails/conf_2.jpg', duration: '12:30', channel: 'Módulo Configurações' 
    },
    { 
      id: "conf_3", 
      title: "Registro de feriados", 
      video: "https://treinamento.asafsolucoes.com.br/videos/configuracoes/feriado.mp4", 
      desc: "Como configurar os feriados no sistema.", 
      cadastros: ["Pessoas", "Produtos"],
      thumbnail: 'images/thumbnails/conf_3.jpg', duration: '05:45', channel: 'Módulo Configurações' 
    },
    { 
      id: "conf_4", 
      title: "Dados da empresa", 
      video: "https://treinamento.asafsolucoes.com.br/videos/configuracoes/empresa.mp4", 
      desc: "Preencha ou customize os dados da(s) sua(s) empresa(s).", 
      cadastros: ["Pessoas", "Empresas"],
      thumbnail: 'images/thumbnails/conf_4.jpg', duration: '07:10', channel: 'Módulo Configurações' 
    },
    { 
      id: "conf_5", 
      title: "Configuração de parâmetros", 
      video: "https://treinamento.asafsolucoes.com.br/videos/configuracoes/parametros.mp4", 
      desc: "Configure os parâmetros dos módulos contratados", 
      cadastros: ["Pessoas", "Empresas"],
      thumbnail: 'images/thumbnails/conf_5.jpg', duration: '15:00', channel: 'Módulo Configurações' 
    }
  ],
  "Vendas": [
    { id: "vend_1", title: "Se preparando para vender...", video: "https://treinamento.asafsolucoes.com.br/videos/vendas/preparacao.mp4", desc: "Para estar pronto para as vendas, você precisará aprender a cadastrar produtos, categorias de produtos e unidades de medida.", cadastros: ["Pessoas", "Produtos"], thumbnail: 'images/thumbnails/vend_1.jpg', duration: '18:50', channel: 'Módulo Vendas' },
    { id: "vend_2", title: "É hora de vender!", video: "https://treinamento.asafsolucoes.com.br/videos/vendas/registro_venda.mp4", desc: "Aprenda a registrar suas vendas, aplicar descontos e imprimir notas fiscais.", cadastros: ["Pessoas", "NFe","Produtos"], thumbnail: 'images/thumbnails/vend_2.jpg', duration: '25:10', channel: 'Módulo Vendas' },
    { id: "vend_3", title: "Venda faturada", video: "https://treinamento.asafsolucoes.com.br/videos/vendas/venda_faturada.mp4", desc: "Aprenda a registrar vendas a prazo.", cadastros: ["Pessoas", "NFe","Produtos"], thumbnail: 'images/thumbnails/vend_3.jpg', duration: '14:55', channel: 'Módulo Vendas' },
    { id: "vend_4", title: "PDV (Ponto de Venda)", video: "https://treinamento.asafsolucoes.com.br/videos/vendas/pdv.mp4", desc: "Aprenda a utilizar o PDV, trazendo facilidade e agilidade em suas vendas.", cadastros: ["Pessoas", "Produtos"], thumbnail: 'images/thumbnails/vend_4.jpg', duration: '22:40', channel: 'Módulo Vendas' },
    { id: "vend_5", title: "Emissão de nota fiscal", video: "https://treinamento.asafsolucoes.com.br/videos/vendas/emissao_nfe.mp4", desc: "Não gerou a nota fiscal no momento da venda ou precisa reemitir uma nota? Aprenda como gerar notas fiscais no sistema.", cadastros: ["Pessoas", "Empresas"], thumbnail: 'images/thumbnails/vend_5.jpg', duration: '11:15', channel: 'Módulo Vendas' }
  ],
  "Estoque": [
    { id: "est_1", title: "Entrada e saída de estoque", video: "https://treinamento.asafsolucoes.com.br/videos/estoque/entrada_saida.mp4", desc: "Aprenda a dar entrada e saída de produtos em seu estoque.", cadastros: ["Produtos"], thumbnail: 'images/thumbnails/est_1.jpg', duration: '11:20', channel: 'Módulo Estoque' },
    { id: "est_2", title: "Visão geral do estoque", video: "https://treinamento.asafsolucoes.com.br/videos/estoque/visao_geral.mp4", desc: "Análise de saldos, itens críticos e indicadores de giro.", cadastros: ["Produtos"], thumbnail: 'images/thumbnails/est_2.jpg', duration: '09:00', channel: 'Módulo Estoque' },
    { id: "est_3", title: "Gestão de vencimentos", video: "https://treinamento.asafsolucoes.com.br/videos/estoque/gestao_vencimentos.mp4", desc: "Controle de lotes e prazos para produtos perecíveis.", cadastros: ["Produtos"], thumbnail: 'images/thumbnails/est_3.jpg', duration: '07:30', channel: 'Módulo Estoque' }
  ],
  "Financeiro": [
    { id: "fin_1", title: "Contas a pagar", video: "https://treinamento.asafsolucoes.com.br/videos/financeiro/contas_pagar.mp4", desc: "Cadastro e acompanhamento de títulos a pagar.", cadastros:["Pessoas","Empresas"], thumbnail: 'images/thumbnails/fin_1.jpg', duration: '13:45', channel: 'Módulo Financeiro' },
    { id: "fin_2", title: "Contas a receber", video: "https://treinamento.asafsolucoes.com.br/videos/financeiro/contas_receber.mp4", desc: "Registro e acompanhamento de faturas a receber.", cadastros:["Pessoas"], thumbnail: 'images/thumbnails/fin_2.jpg', duration: '12:50', channel: 'Módulo Financeiro' },
    { id: "fin_3", title: "Faturas", video: "https://treinamento.asafsolucoes.com.br/videos/financeiro/faturas.mp4", desc: "Gerenciamento de faturas emitidas e recebidas.", cadastros:["Pessoas","Produtos"], thumbnail: 'images/thumbnails/fin_3.jpg', duration: '10:05', channel: 'Módulo Financeiro' },
    { id: "fin_4", title: "Cobranças", video: "https://treinamento.asafsolucoes.com.br/videos/financeiro/cobrancas.mp4", desc: "Política e registro de atividades de cobrança.", cadastros:["Pessoas"], thumbnail: 'images/thumbnails/fin_4.jpg', duration: '08:20', channel: 'Módulo Financeiro' },
    { id: "fin_5", title: "Extrato", video: "https://treinamento.asafsolucoes.com.br/videos/financeiro/extrato.mp4", desc: "Consulta consolidada de lançamentos financeiros.", cadastros:["Empresas"], thumbnail: 'images/thumbnails/fin_5.jpg', duration: '06:40', channel: 'Módulo Financeiro' },
    { id: "fin_6", title: "Caixa Entrada/Saída", video: "https://treinamento.asafsolucoes.com.br/videos/financeiro/caixa_movimento.mp4", desc: "Registro de entradas e saídas no caixa.", cadastros:["Empresas"], thumbnail: 'images/thumbnails/fin_6.jpg', duration: '09:30', channel: 'Módulo Financeiro' },
    { id: "fin_7", title: "Abertura de Caixa", video: "https://treinamento.asafsolucoes.com.br/videos/financeiro/abertura_caixa.mp4", desc: "Procedimento para abertura e fechamento do caixa.", cadastros:["Empresas"], thumbnail: 'images/thumbnails/fin_7.jpg', duration: '11:00', channel: 'Módulo Financeiro' }
  ],
  "Agendamento": [
    { id: "ag_1", title: "Configurações Básicas", video: "https://treinamento.asafsolucoes.com.br/videos/agendamento/configuracoes.mp4", desc: "Aprenda as configurações básicas necessárias para utilização do módulo de agendamento.", cadastros:["Pessoas","Quadro de Horário","Feriados"], thumbnail: 'images/thumbnails/ag_1.jpg', duration: '16:25', channel: 'Módulo Agendamento' },
    { id: "ag_2", title: "Criação de catálogo", video: "https://treinamento.asafsolucoes.com.br/videos/agendamento/catalogo.mp4", desc: "Aprenda a criar catálogo de serviços/produtos para agendamento.", cadastros:["Pessoas","Quadro de Horário","Feriados"], thumbnail: 'images/thumbnails/ag_2.jpg', duration: '11:40', channel: 'Módulo Agendamento' },
    { id: "ag_3", title: "Parâmetros de agendamento", video: "https://treinamento.asafsolucoes.com.br/videos/agendamento/parametros.mp4", desc: "Aprenda a configurar parâmetros do módulo de agendamento.", cadastros:["Pessoas","Quadro de Horário","Feriados"], thumbnail: 'images/thumbnails/ag_3.jpg', duration: '10:55', channel: 'Módulo Agendamento' }
  ],
  "Cadastros": [
    { id: "cad_1", title: "Pessoas (clientes/fornecedores)", video: "https://treinamento.asafsolucoes.com.br/videos/cadastros/pessoas.mp4", desc: "Cadastro de clientes e fornecedores.", cadastros:[], thumbnail: 'images/thumbnails/cad_1.jpg', duration: '17:10', channel: 'Módulo Cadastros' },
    { id: "cad_2", title: "Produto", video: "https://treinamento.asafsolucoes.com.br/videos/cadastros/produto.mp4", desc: "Cadastro de produtos com SKU e tributação.", cadastros:[], thumbnail: 'images/thumbnails/cad_2.jpg', duration: '19:30', channel: 'Módulo Cadastros' },
    { id: "cad_3", title: "Serviços", video: "https://treinamento.asafsolucoes.com.br/videos/cadastros/servicos.mp4", desc: "Cadastro de serviços e preços.", cadastros:[], thumbnail: 'images/thumbnails/cad_3.jpg', duration: '09:45', channel: 'Módulo Cadastros' },
    { id: "cad_4", title: "Quadro de Horário", video: "https://treinamento.asafsolucoes.com.br/videos/cadastros/quadro_horario.mp4", desc: "Definição de turnos e horários.", cadastros:[], thumbnail: 'images/thumbnails/cad_4.jpg', duration: '12:00', channel: 'Módulo Cadastros' },
    { id: "cad_5", title: "Feriados", video: "https://treinamento.asafsolucoes.com.br/videos/cadastros/feriados.mp4", desc: "Cadastro de feriados e regras.", cadastros:[], thumbnail: 'images/thumbnails/cad_5.jpg', duration: '06:15', channel: 'Módulo Cadastros' },
    { id: "cad_6", title: "Empresas", video: "https://treinamento.asafsolucoes.com.br/videos/cadastros/empresas.mp4", desc: "Dados fiscais e parâmetros por empresa.", cadastros:[], thumbnail: 'images/thumbnails/cad_6.jpg', duration: '11:50', channel: 'Módulo Cadastros' }
  ],
  "Parâmetros": [
    { id: "par_1", title: "Parâmetros dos Módulos", video: "https://treinamento.asafsolucoes.com.br/videos/parametros/parametros_modulos.mp4", desc: "Ajustes e parâmetros que impactam todos os módulos.", cadastros:["Empresas"], thumbnail: 'images/thumbnails/par_1.jpg', duration: '20:30', channel: 'Módulo Parâmetros' }
  ]
};
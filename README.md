# 🎬 TreinaHydra

<div align="center">

![TreinaHydra Logo](https://img.shields.io/badge/TreinaHydra-Plataforma%20de%20Treinamento-blue?style=for-the-badge)

**Plataforma moderna de vídeos de treinamento com organização inteligente por categorias**

[![Status](https://img.shields.io/badge/status-ativo-brightgreen?style=flat-square)](https://github.com/usuario/treinahydra)
[![Versão](https://img.shields.io/badge/versão-1.0.0-blue?style=flat-square)](https://github.com/usuario/treinahydra/releases)
[![Licença](https://img.shields.io/badge/licença-MIT-lightgrey?style=flat-square)](LICENSE)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://html.spec.whatwg.org/)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://www.w3.org/Style/CSS/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://www.ecma-international.org/ecma-262/)

[Demo](https://demo.treinahydra.com) • [Documentação](https://docs.treinahydra.com) • [Suporte](#-suporte)

</div>

---

## 📋 Índice

- [🚀 Sobre o Projeto](#-sobre-o-projeto)
- [✨ Funcionalidades](#-funcionalidades)
- [🛠️ Tecnologias](#️-tecnologias)
- [📂 Estrutura](#-estrutura-do-projeto)
- [🏃‍♂️ Início Rápido](#️-início-rápido)
- [⚙️ Configuração](#️-configuração)
- [📝 Como Adicionar Vídeos](#-como-adicionar-vídeos)
- [🎨 Personalização](#-personalização)
- [📱 Responsividade](#-responsividade)
- [🤝 Contribuindo](#-contribuindo)
- [📞 Suporte](#-suporte)
- [📄 Licença](#-licença)

---

## 🚀 Sobre o Projeto

O **TreinaHydra** é uma plataforma web moderna e responsiva desenvolvida para hospedar, organizar e apresentar vídeos de treinamento de forma intuitiva e profissional. 

### 🎯 **Por que escolher o TreinaHydra?**

- ⚡ **Zero dependências** - Construído com tecnologias web nativas
- 🔧 **Fácil manutenção** - Gerenciamento centralizado de conteúdo
- 📱 **Totalmente responsivo** - Funciona em qualquer dispositivo
- 🌙 **Tema claro/escuro** - Experiência visual adaptável
- 🚀 **Performance otimizada** - Carregamento rápido e fluido

---

## ✨ Funcionalidades

<table>
<tr>
<td width="50%">

### 🏠 **Interface Principal**
- Galeria com grid responsivo
- Categorização automática
- Busca inteligente em tempo real
- Navegação lateral dinâmica
- Thumbnails com fallback

</td>
<td width="50%">

### 🎥 **Player Avançado**
- Interface limpa e intuitiva
- Playlist contextual por categoria
- Autoplay inteligente
- Controles personalizados
- Informações detalhadas do vídeo

</td>
</tr>
</table>

### 🌟 **Destaques Técnicos**

- 🔄 **Autoplay Contextual**: Reprodução automática do próximo vídeo da mesma categoria
- 🏷️ **Tags Dinâmicas**: Sistema de cadastros relacionados para melhor organização
- 💾 **Persistência Local**: Preferências salvas no navegador
- 🎨 **CSS Moderno**: Variáveis CSS para fácil personalização de temas
- 📊 **Gestão Centralizada**: Arquivo único para todos os dados de vídeos

---

## 🛠️ Tecnologias

<div align="center">

| Frontend | Funcionalidades | Performance |
|----------|----------------|-------------|
| ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white) | ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white) | ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black) |
| Estrutura semântica | Flexbox & Grid | ES6+ Vanilla JS |

</div>

### 🎨 **Recursos CSS Avançados**
- CSS Grid Layout para galeria responsiva
- Flexbox para alinhamento perfeito
- Variáveis CSS para temas dinâmicos
- Animações suaves e transições
- Media queries para responsividade

### ⚡ **JavaScript Moderno**
- ES6+ sem dependências externas
- Manipulação dinâmica do DOM
- Event listeners otimizados
- Local Storage para persistência
- Fetch API para recursos externos

---

## 📂 Estrutura do Projeto

```
treinahydra/
├── 📄 index.html              # Página principal com galeria
├── 📄 player.html             # Player dedicado para vídeos
├── 🎨 style.css               # Estilos globais da aplicação
├── 📖 README.md               # Documentação do projeto
├── 
├── 📁 js/
│   ├── 🗄️  videos.js          # ⭐ Banco de dados dos vídeos
│   ├── 🏠 script_index.js     # Lógica da página principal
│   └── 🎥 script_player.js    # Lógica do player de vídeo
├── 
├── 📁 images/
│   ├── 📁 thumbnails/         # Miniaturas dos vídeos
│   ├── 👤 user.jpg            # Avatar do usuário
│   └── 🏷️  logo.png           # Logo da plataforma
└── 
└── 📁 videos/
    ├── 📁 configuracoes/      # Vídeos de configuração
    ├── 📁 vendas/             # Vídeos de vendas
    ├── 📁 estoque/            # Vídeos de estoque
    └── 📁 ...                 # Outras categorias
```

---

## 🏃‍♂️ Início Rápido

### 📥 **Instalação**

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/treinahydra.git

# Acesse o diretório
cd treinahydra

# Abra no navegador
open index.html
```

### 🌐 **Executando Localmente**

> **💡 Dica**: Para desenvolvimento, use um servidor local para evitar problemas de CORS

```bash
# Python 3
python -m http.server 8000

# Node.js (npx)
npx serve .

# PHP
php -S localhost:8000
```

Acesse: `http://localhost:8000`

---

## ⚙️ Configuração

### 🎬 **Estrutura de Dados dos Vídeos**

O arquivo `js/videos.js` é o coração da plataforma. Estrutura base:

```javascript
const videoDatabase = {
  "Categoria Exemplo": [
    {
      id: "exemplo_001",                    // ID único (obrigatório)
      title: "Título do Vídeo",             // Título principal
      video: "videos/exemplo/video.mp4",    // Caminho do arquivo
      desc: "Descrição detalhada...",       // Descrição completa
      cadastros: ["Tag1", "Tag2"],          // Tags relacionadas
      thumbnail: "images/thumbnails/ex.jpg", // Miniatura
      duration: "15:30",                     // Duração (MM:SS)
      channel: "Módulo Exemplo"              // Canal/Módulo
    }
  ]
};
```

---

## 📝 Como Adicionar Vídeos

### 📋 **Passo a Passo Simplificado**

<details>
<summary>🎯 <strong>Clique para ver o tutorial completo</strong></summary>

#### 1️⃣ **Organize os Arquivos**

```bash
# Estrutura recomendada
videos/sua-categoria/video.mp4
images/thumbnails/video-thumb.jpg
```

#### 2️⃣ **Edite o Banco de Dados**

Abra `js/videos.js` e adicione:

```javascript
"Sua Nova Categoria": [
  {
    id: "novo_video_001",
    title: "Meu Novo Vídeo de Treinamento",
    video: "videos/nova-categoria/novo-video.mp4",
    desc: "Descrição detalhada sobre o conteúdo abordado neste vídeo de treinamento.",
    cadastros: ["Iniciante", "Prático", "Tutorial"],
    thumbnail: "images/thumbnails/novo-video-thumb.jpg",
    duration: "12:45",
    channel: "Módulo Avançado"
  }
]
```

#### 3️⃣ **Resultado Automático**

✅ Vídeo aparece na galeria  
✅ Categoria no menu lateral  
✅ Busca funcional  
✅ Autoplay configurado  

</details>

### 📊 **Referência das Propriedades**

| Propriedade | Tipo | Obrigatório | Descrição |
|-------------|------|-------------|-----------|
| `id` | String | ✅ | Identificador único (sem espaços/acentos) |
| `title` | String | ✅ | Título exibido na interface |
| `video` | String | ✅ | Caminho do arquivo ou URL |
| `desc` | String | ❌ | Descrição detalhada |
| `cadastros` | Array | ❌ | Tags para categorização |
| `thumbnail` | String | ❌ | Caminho da miniatura |
| `duration` | String | ❌ | Duração no formato "MM:SS" |
| `channel` | String | ❌ | Nome do módulo/canal |

---

## 🎨 Personalização

### 🌈 **Temas e Cores**

Modifique as variáveis CSS em `style.css`:

```css
:root {
  --primary-color: #3498db;      /* Cor principal */
  --secondary-color: #2ecc71;    /* Cor secundária */
  --background-light: #ffffff;   /* Fundo tema claro */
  --background-dark: #2c3e50;    /* Fundo tema escuro */
  --text-light: #333333;         /* Texto tema claro */
  --text-dark: #ecf0f1;          /* Texto tema escuro */
}
```

### 🎭 **Customização Avançada**

<details>
<summary>🎨 <strong>Ver opções de personalização</strong></summary>

- **Logo**: Substitua `images/logo.png`
- **Favicon**: Adicione `favicon.ico` na raiz
- **Fonte**: Modifique as importações CSS
- **Layout**: Ajuste o grid CSS na galeria
- **Animações**: Personalize as transições

</details>

---

## 📱 Responsividade

### 📊 **Breakpoints Suportados**

| Dispositivo | Resolução | Layout |
|-------------|-----------|--------|
| 📱 Mobile | < 768px | 1 coluna |
| 📱 Tablet | 768px - 1024px | 2 colunas |
| 💻 Desktop | > 1024px | 3+ colunas |

### ✅ **Recursos Responsivos**

- Grid flexível baseado no tamanho da tela
- Menu lateral colapsável em mobile
- Player adaptável para touch
- Imagens otimizadas para diferentes densidades

---

## 🤝 Contribuindo

Contribuições são sempre bem-vindas! 

### 🛠️ **Como Contribuir**

1. 🍴 Fork o projeto
2. 🌟 Crie uma branch (`git checkout -b feature/nova-funcionalidade`)
3. 💾 Commit suas mudanças (`git commit -am 'Adiciona nova funcionalidade'`)
4. 📤 Push para a branch (`git push origin feature/nova-funcionalidade`)
5. 🎉 Abra um Pull Request

### 🐛 **Reportar Bugs**

Encontrou um problema? [Abra uma issue](https://github.com/dsantosinfo/treinahydra/issues)

---

## 📞 Suporte

<div align="center">

### 👨‍💻 **Desenvolvedor**

**Asaf Soluções**

[![Website](https://img.shields.io/badge/Website-asafsolucoes.com.br-blue?style=for-the-badge&logo=google-chrome)](https://asafsolucoes.com.br/)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-21%2096668--1503-25D366?style=for-the-badge&logo=whatsapp)](https://wa.me/5521966681503)

</div>

### 📧 **Canais de Suporte**

- 🌐 **Site Oficial**: [asafsolucoes.com.br](https://asafsolucoes.com.br/)
- 📱 **WhatsApp**: [21 96668-1503](https://wa.me/5521966681503)
- 📧 **Email**: contato@asafsolucoes.com.br
- 💬 **Issues**: [GitHub Issues](https://github.com/dsantosinfo/treinahydra/issues)

---

## 📄 Licença

Este projeto está licenciado sob a **Licença MIT** - veja o arquivo [LICENSE](LICENSE) para detalhes.

```
MIT License - Livre para uso comercial e pessoal
© 2024 Asaf Soluções - Todos os direitos reservados
```

---

<div align="center">

**⭐ Se este projeto foi útil para você, considere dar uma estrela!**

[![GitHub stars](https://img.shields.io/github/stars/seu-usuario/treinahydra?style=social)](https://github.com/dsantosinfo/treinahydra/stargazers)

---

*Desenvolvido com ❤️ por [Asaf Soluções](https://asafsolucoes.com.br/)*

</div>
# 🧪 React Native - Supabase Auth

Bem-vindo ao meu laboratório de estudos em React Native. Como um desenvolvedor focado no ecossistema nativo da Apple (Swift / SwiftUI), criei este repositório para documentar minha jornada de transição e adaptação ao desenvolvimento híbrido, mapeando paralelos arquitetônicos entre o mundo iOS nativo e o ecossistema React.

## 🎯 Objetivo do Projeto
Este não é um produto final, mas sim um *playground* focado em engenharia de software e arquitetura limpa. O objetivo é testar os limites do framework, focar em performance nativa e validar integrações modernas sem depender de bibliotecas visuais pesadas.

## 🚀 Principais Aprendizados & Features

* **Roteamento Avançado com Expo Router:** Implementação de rotas baseadas em arquivos (File-based routing), organização de layouts (`_layout.tsx`), grupos de rotas e modais nativas de interceptação.
* **Integração Nativa de Tabs (Liquid Glass):** Utilização da API experimental `NativeTabs` para renderizar uma `UITabBar` real do iOS por debaixo dos panos, alcançando o efeito de *Liquid Glass* com zero código customizado ou hacks visuais.
* **Autenticação com Supabase:** Fluxo completo de Login usando o ecossistema do Supabase (PostgreSQL), explorando o gerenciamento de estado global para controle de rotas protegidas (Acesso Restrito vs. Área Logada).
* **Micro Design System Semântico:** Criação de um sistema híbrido de Cores (utilizando *Asset Catalog* + código) e Tipografia, garantindo suporte automático e escalável ao *Dark Mode* e acessibilidade (Dynamic Type), seguindo os princípios minimalistas de design nativo.

## 🛠️ Stack Tecnológica

* **Framework:** React Native & Expo (SDK 55)
* **Linguagem:** TypeScript
* **Navegação:** Expo Router v6
* **Backend / Auth:** Supabase
* **Design:** Custom Semantic System (Sem dependências externas de UI)

## 📂 Arquitetura de Pastas

O projeto adota a resolução de caminhos absolutos (`@/`) para evitar a confusão de imports relativos (`../../../`), dividindo claramente as rotas da regra de negócio:

```text
📦 meuapp
 ┣ 📂 app                  # A "planta baixa" da navegação (Expo Router)
 ┃ ┣ 📂 (auth)             # Grupo de rotas deslogadas (Login)
 ┃ ┣ 📂 (tabs)             # A UITabBar nativa
 ┃ ┗ 📜 _layout.tsx        # Controle principal do Stack (UINavigationController)
 ┣ 📂 src                  # O coração do aplicativo
 ┃ ┣ 📂 features           # Regras de negócio separadas por domínio (ex: auth, perfil)
 ┃ ┗ 📂 shared             # Componentes globais (Design System: Button, Text, Input)
 ┣ 📂 constants            # Temas, cores semânticas e configurações
 ┗ 📜 app.json             # Configurações do compilador Expo

# Controle de Migrações VoIP — 3CX para Yeastar

Painel web estático para acompanhamento das migrações de clientes do **3CX** para o **Yeastar**, pronto para publicação gratuita no **GitHub Pages**.

## Funcionalidades

- **6 etapas de status**:
  1. `Não iniciado`
  2. `VM criada`
  3. `Backup carregado no Yeastar`
  4. `Pronto para virada`
  5. `Cliente migrado`
  6. `Cliente migrado e relatórios e gravações salvos (concluído)`
- **Observações editáveis direto na tabela** (salvamento automático ao sair do campo).
- **Filtro por período** (`Até 31/12/2026`, `2027` e `Todos`), **filtro por status** (inclusive clicando nos cards de resumo) e **busca** por cliente, IP ou observação.
- **Cadastro/edição completa** via modal (`+ Novo Cliente` / `Editar`) com URL do Yeastar, IP privado, IP de rede, máscara, gateway e IP público.
- **Backup & Exportação**: exporte para **CSV** (Excel) ou **JSON** e importe o JSON em qualquer navegador/máquina.
- **Tema claro/escuro automático** com botão de alternância no topo.

## Como gerar o link no GitHub Pages

1. Acesse [github.com](https://github.com) e clique em **New repository** (ex.: `controle-migracoes-voip`).
   - Dica: se quiser que o link fique privado para a organização/empresa, use GitHub Enterprise/Team ou mantenha dados sensíveis apenas no backup JSON local.
2. No repositório criado, clique em **Add file → Upload files**.
3. Envie os arquivos desta pasta:
   - `index.html`
   - `styles.css`
   - `app.js`
   - `README.md`
4. Clique em **Commit changes**.
5. Vá em **Settings → Pages**.
6. Em **Build and deployment → Source**, selecione **Deploy from a branch**, escolha a branch `main` e a pasta `/ (root)`, e clique em **Save**.
7. Em cerca de 1 minuto o GitHub exibirá o link público do seu painel (ex.: `https://seu-usuario.github.io/controle-migracoes-voip/`).

> **Observação sobre salvamento**: como o GitHub Pages hospeda apenas arquivos estáticos (sem servidor), todas as alterações feitas no painel ficam salvas automaticamente no navegador (`localStorage`). Use o botão **Backup JSON** periodicamente para guardar uma cópia ou transferir os dados para outro computador.

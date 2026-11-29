# Locação de ternos — protótipo

Protótipo clicável em HTML, CSS e JavaScript puro. Não precisa instalar nada.

## Como rodar no VS Code
1. Abra a pasta `locacao-ternos` no VS Code (Arquivo > Abrir Pasta).
2. Instale a extensão **Live Server** (Ritwick Dey).
3. Clique com o botão direito em `index.html` > **Open with Live Server**.

## Estrutura
- `index.html`: estrutura da página e menu lateral.
- `css/styles.css`: estilos (tema claro e escuro automáticos).
- `js/app.js`: todas as telas e regras.

## Mapa do `app.js`
- Dados de exemplo: `CLIENTS`, `STOCK` (estoque) e `RENT` (locações).
- Status da locação: `ST`, `stl()`, `urg()` (regra de urgência: ajuste ou lavagem a 1 dia da retirada).
- Telas: `home()` (Hoje), `agenda()`, `list()` (Locações), `clients()`, `hist()`, `wiz()` (nova locação / edição), `contract()`.
- Pagamento: `total()`, `soma()`, `pgv()` (várias formas de pagamento).
- `draw()` redesenha a tela e `bind()` liga os cliques.

## Regras de data
- A loja não abre aos domingos. A retirada é um dia útil antes do evento e a devolução, o próximo dia útil depois (sábado conta como dia útil). Funções `prevBiz()` e `nextBiz()`.
- A data "de hoje" do protótipo é fixa em `TODAY` (início do `app.js`).

## Observações
- Os dados ficam só na memória: ao recarregar a página, voltam ao exemplo.
- A fonte vem do Google Fonts (precisa de internet; sem ela, usa fontes do sistema).
- Nomes e clientes do exemplo são inventados.

## Estoque
- Menu Estoque: cadastrar, editar e excluir peças (tipo, modelo, cor, estampa, tamanho, quantidade, valor do aluguel, fornecedor e código).
- Uma peça com quantidade 3 pode ser alugada por até 3 clientes ao mesmo tempo nas mesmas datas.
- Peça que já aparece em alguma locação não pode ser excluída.
- Funções no `app.js`: `stock()`, `sform()`, `startS()`, `saveS()`, `delS()`.

## Design
- Identidade preto e dourado (menu lateral preto, detalhes dourados). Tema claro, escuro ou automático, escolhido no rodapé do menu.
- As cores ficam no começo do `css/styles.css` (variáveis `--gold`, `--bg`, `--sf`...). Para mudar o dourado, altere `--gold`, `--gold2` e `--goldtxt`.
- Pagamentos posteriores: menu Ações > "Registrar pagamento" (ou botão "Receber" na lista). Cada pagamento guarda forma, valor e data.
- Atalhos: `Esc` fecha menus e janelas. Excluir e trocar status mostram "Desfazer".

## Novidades desta versão
- **Login**: tela de entrada com um acesso único. Padrão: `may@mayternos.com` / `mayternos` (troque em Configurações). É só uma barreira visual no navegador; para proteger dados de verdade é preciso servidor.
- **Configurações**: troca de e-mail e senha de login e botão Sair.
- **Solicitações**: pedidos de peças feitos por clientes ou pela loja (status Pendente, Encomendado, Chegou, Cancelado).
- Status "Em preparação" virou **Locado**. Card do topo agora é **Devoluções em atraso**.
- Agenda com filtros por tipo (retirada, evento, devolução, ajuste, passagem, lavagem, externo).
- Correções: edição de cliente só vale ao salvar, itens revalidados ao mudar datas, retirada exige pagamento integral, aviso de taxa de urgência, WhatsApp sem telefone, data de hoje real e escape de HTML.

- Solicitações: campo "Quem pediu" com busca (nome, CPF ou celular). Hoje: card de Retiradas em atraso. WhatsApp agora fica dentro do menu Ações.

- Status "Para devolução" removido (era igual a Retirado). Agora o sistema mostra "Devolve hoje" e "Devolve amanhã" automaticamente pelas datas.
- Menu Ações mais enxuto (status recolhido) e que se ajusta ao tamanho da tela. Agenda no menu lateral.
- Login em tela dividida. Para usar uma foto real no painel esquerdo, salve-a como `img/login.jpg` (pasta `img` ao lado de `css` e `js`).

## Configurações e armazenamento
- **Armazenamento:** mostra quantos clientes, peças, locações e pagamentos existem e o tamanho dos dados. Contratos não são guardados: são gerados na hora a partir da locação.
- **Backup completo (.json):** um arquivo com clientes, estoque, locações (com pagamentos), solicitações e o texto da assinatura. Não inclui senhas nem PINs. Contém dados pessoais: guarde com cuidado.
- **Planilhas (.csv):** locações, pagamentos, clientes e estoque, para abrir no Excel (separador `;`, acentos corretos).
- **Restaurar:** escolha o arquivo `.json`, confira o resumo e confirme. Substitui os dados atuais e mostra "Desfazer".
- Funções no `app.js`: `bkData()`, `exportCSV()`, `parseBkp()`, `applyData()`, `cfgBackup()`.

- **Bloqueio automático:** o Dashboard e as Configurações pedem o PIN da administradora e voltam a bloquear sozinhos assim que você sai da página (inclusive ao pular de uma para a outra). Não há mais botão de bloquear. Função `draw()`, variável `ADMV`.

- **Cadastro do cliente completo:** nome completo, CPF, RG, telefone para contato, CEP e endereço. Aparecem na tela "Nova locação" (cliente novo e edição), no histórico do cliente e no contrato. Cliente novo exige nome e sobrenome. Clientes antigos sem RG, CEP ou endereço continuam funcionando (o contrato mostra "—").
- **Ajustes:** o campo "Altura do paletó" foi retirado do formulário e da exibição.

## Como o código está organizado
É uma página única (SPA, *single-page application*): o `index.html` é só a "casca" (tela de login, menu lateral e um `<main id="m">` vazio). O `js/app.js` desenha cada tela dentro desse `<main>`:
1. Cada tela é uma função que devolve HTML em texto: `home()`, `agenda()`, `list()`, `clients()`, `wiz()`, `contract()`, `stock()`, `dash()`, `sales()`, `cfg()`...
2. `go("nome")` troca a variável `view` e chama `draw()`.
3. `draw()` escolhe a função da tela atual, coloca o resultado em `#m` e chama `bind()`.
4. `bind()` liga os cliques e campos do que acabou de ser desenhado.
Todo o estado fica em variáveis globais (`view`, `D` = locação em edição, `menu`, `pay`...) e nos dados (`CLIENTS`, `STOCK`, `RENT`, `REQ`).
O arquivo não é minificado: os nomes são legíveis, mas muitas linhas são longas porque o HTML das telas está em *template strings* de uma linha só.

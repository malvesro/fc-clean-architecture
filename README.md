# FC Clean Architecture

Projeto TypeScript com Clean Architecture, casos de uso e adaptadores Sequelize.

## Requisitos

- Node.js
- npm

## Instalação

```bash
npm install
```

## Testes

Execute a suíte completa com verificação de tipos antes do Jest:

```bash
npm test
```

Os testes de integração usam SQLite em memória (`:memory:`), portanto não é necessário configurar ou iniciar um banco de dados externo. Os arquivos de teste de cada Use Case são:

| Use Case | Teste de unidade | Teste de integração |
| --- | --- | --- |
| Create | `src/usecase/product/create/create.product.unit.spec.ts` | `src/usecase/product/create/create.product.integration.spec.ts` |
| Find | `src/usecase/product/find/find.product.unit.spec.ts` | `src/usecase/product/find/find.product.integration.spec.ts` |
| List | `src/usecase/product/list/list.product.unit.spec.ts` | `src/usecase/product/list/list.product.integration.spec.ts` |
| Update | `src/usecase/product/update/update.product.unit.spec.ts` | `src/usecase/product/update/update.product.integration.spec.ts` |

Os testes unitários validam a lógica com o repositório mockado; os testes de integração validam o fluxo com Sequelize e SQLite. Execute todos os testes de `Product` com:

```bash
npx jest src/usecase/product --runInBand
```

Para executar um teste específico, informe o caminho do arquivo, por exemplo:

```bash
npx jest src/usecase/product/update/update.product.integration.spec.ts --runInBand
```

---

## API HTTP: Listagem de Produtos

### Iniciar a API

Após instalar as dependências, inicie o servidor:

```bash
npm run dev
```

Por padrão, a API ficará disponível em `http://localhost:3000`. É possível alterar a porta definindo a variável de ambiente `PORT`.

### Consultar produtos

Envie uma requisição `GET` para `/product`:

```bash
curl http://localhost:3000/product
```

A resposta tem status `200` e é retornada em JSON, no formato `{"products":[{"id":"...","name":"...","price":100}]}`. A API usa SQLite em memória; se não houver produtos cadastrados, o retorno será `{"products":[]}`.

### Executar o teste E2E da listagem

Para rodar somente o teste E2E de `GET /product`:

```bash
npx jest src/infrastructure/api/__tests__/product.e2e.spec.ts --runInBand
```

O teste prepara produtos no SQLite em memória, faz uma requisição HTTP real com Supertest e valida o status `200` e os dados retornados. Não é necessário iniciar o servidor separadamente.

Para executar os testes E2E de todos os endpoints da API, incluindo Customer:

```bash
npm run test:e2e
```

## Instruções para rodar os testes

Execute a suíte completa (inclui verificação de tipos TypeScript antes do Jest):

```bash
npm test
```

Para executar somente os testes unitários da entidade `Product`:

```bash
npx jest src/domain/product/entity/product.spec.ts --runInBand
```

Os testes de integração usam SQLite em memória e não precisam de um banco de dados externo.
